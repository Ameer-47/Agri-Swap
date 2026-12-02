const fs = require("fs");
const path = require("path");
const dns = require("dns");

// Optimize DNS lookup to prioritize IPv4 over synthetic IPv6 / NAT64 prefixes
if (typeof dns.setDefaultResultOrder === "function") {
    dns.setDefaultResultOrder("ipv4first");
}

/**
 * AGRI-SWAP Decoupled Vision Client
 *
 * Forwards image inference requests to a dedicated Python vision microservice
 * running ResNet50. This completely isolates heavy TensorFlow memory (>350 MB)
 * from the 512 MB Render backend instance, preventing OOM crashes.
 */

const DEFAULT_LOCAL_VISION_URL = "http://127.0.0.1:5001";
const DEFAULT_PRODUCTION_VISION_URL = "https://agri-swap-vision.onrender.com";
const DEFAULT_TIMEOUT_MS = 35000; // 35s allows for cloud cold-boot spinup on Render free tier
const RETRYABLE_HTTP_STATUSES = new Set([502, 503, 504, 520, 521, 522, 523, 524]);

const DEFAULT_RETRY_CONFIG = {
    maxAttempts: 4,                  // Total attempts: 1 initial + up to 3 retries
    initialDelayMs: 2500,            // 2.5s initial backoff
    backoffMultiplier: 2.0,          // Exponential multiplier: 2.5s -> 5.0s -> 10.0s
    maxDelayMs: 10000,               // 10s max delay per backoff step
    minAttemptBudgetMs: 5000,        // 5s minimum remaining ms to justify starting a new attempt
    perAttemptTimeoutMs: 12000       // Max timeout for an individual HTTP attempt
};

function getRetryConfig() {
    const rawAttempts = parseInt(process.env.VISION_MAX_RETRIES, 10);
    const rawInitialDelay = parseInt(process.env.VISION_INITIAL_RETRY_DELAY_MS, 10);
    const rawMaxDelay = parseInt(process.env.VISION_MAX_RETRY_DELAY_MS, 10);
    const rawMinBudget = parseInt(process.env.VISION_MIN_ATTEMPT_BUDGET_MS, 10);
    const rawPerAttempt = parseInt(process.env.VISION_PER_ATTEMPT_TIMEOUT_MS, 10);

    return {
        maxAttempts: Number.isFinite(rawAttempts) && rawAttempts >= 1 ? rawAttempts : DEFAULT_RETRY_CONFIG.maxAttempts,
        initialDelayMs: Number.isFinite(rawInitialDelay) && rawInitialDelay > 0 ? rawInitialDelay : DEFAULT_RETRY_CONFIG.initialDelayMs,
        backoffMultiplier: DEFAULT_RETRY_CONFIG.backoffMultiplier,
        maxDelayMs: Number.isFinite(rawMaxDelay) && rawMaxDelay > 0 ? rawMaxDelay : DEFAULT_RETRY_CONFIG.maxDelayMs,
        minAttemptBudgetMs: Number.isFinite(rawMinBudget) && rawMinBudget > 0 ? rawMinBudget : DEFAULT_RETRY_CONFIG.minAttemptBudgetMs,
        perAttemptTimeoutMs: Number.isFinite(rawPerAttempt) && rawPerAttempt > 0 ? rawPerAttempt : DEFAULT_RETRY_CONFIG.perAttemptTimeoutMs
    };
}

function calculateBackoffDelay(attemptNumber, config = DEFAULT_RETRY_CONFIG) {
    if (!attemptNumber || attemptNumber <= 1) return config.initialDelayMs;
    const factor = Math.pow(config.backoffMultiplier, attemptNumber - 1);
    const rawDelay = config.initialDelayMs * factor;
    return Math.min(config.maxDelayMs, Math.round(rawDelay));
}

/**
 * Normalizes and sanitizes vision service URL.
 * Automatically removes trailing slashes and any appended '/predict' or '/predict/'
 * so base URL resolution (/predict, /health) works regardless of how the URL is entered.
 */
function normalizeVisionUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return null;
    let url = rawUrl.trim();
    if (!url) return null;
    // Strip trailing slashes
    url = url.replace(/\/+$/, "");
    // If the endpoint path /predict was included in the env var, strip it to get the base URL
    url = url.replace(/\/predict\/?$/i, "");
    url = url.replace(/\/+$/, "");
    return url || null;
}

function getInferenceUrl() {
    // 1. Check primary environment variable and common alias names
    const rawUrl = process.env.VISION_INFERENCE_URL ||
                   process.env.VISION_URL ||
                   process.env.VISION_SERVICE_URL ||
                   process.env.VISION_ENDPOINT ||
                   process.env.VISION_INFERENCE_ENDPOINT ||
                   process.env.IMAGE_INFERENCE_URL ||
                   process.env.IMAGE_SERVICE_URL;

    const normalized = normalizeVisionUrl(rawUrl);
    if (normalized) {
        return normalized;
    }

    // 2. In production, fall back to known deployed vision microservice if env var is missing or un-synced
    if (process.env.NODE_ENV === "production") {
        return DEFAULT_PRODUCTION_VISION_URL;
    }

    // 3. In local development, fall back to localhost vision service
    return DEFAULT_LOCAL_VISION_URL;
}

function getTimeoutMs() {
    const raw = process.env.VISION_TIMEOUT_MS;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TIMEOUT_MS;
}

/**
 * Safely parses response text as JSON, inspecting Content-Type and format first.
 */
function parseResponseSafely(responseText, response) {
    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    const isJsonHeader = contentType.includes("application/json");
    const trimmed = (responseText || "").trim();
    const looksLikeJson = trimmed.startsWith("{") || trimmed.startsWith("[");

    if (isJsonHeader || looksLikeJson) {
        try {
            const data = JSON.parse(responseText);
            return { isJson: true, data };
        } catch {
            // Malformed JSON despite header
        }
    }
    return { isJson: false, rawText: responseText };
}

/**
 * Executes a single HTTP POST inference attempt with safety checks.
 */
async function postInferenceAttempt(fileBuffer, fileName, mimeType, inferenceUrl, timeoutMs, fetchFn = fetch) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const blob = new Blob([fileBuffer], { type: mimeType });
        const formData = new FormData();
        formData.append("image", blob, fileName);

        const targetEndpoint = `${inferenceUrl}/predict`;
        const response = await fetchFn(targetEndpoint, {
            method: "POST",
            body: formData,
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        const responseText = await response.text();

        // 1. Check for transient gateway/proxy errors (e.g., Render container spinning up)
        if (RETRYABLE_HTTP_STATUSES.has(response.status)) {
            return {
                success: false,
                retryable: true,
                status: "service_waking",
                httpStatus: response.status,
                message: "The food image recognition service is currently waking up on cloud servers. Please try again in a few moments, or choose your food in Option B.",
                error: `HTTP ${response.status} (${response.statusText || 'Gateway Error'})`
            };
        }

        // 2. Safe parsing of response body
        const parsed = parseResponseSafely(responseText, response);

        if (parsed.isJson) {
            if (!response.ok) {
                return {
                    success: false,
                    retryable: false,
                    status: parsed.data.status || "inference_failed",
                    httpStatus: response.status,
                    message: parsed.data.message || `Vision service error (HTTP ${response.status}). Please try another image.`,
                    error: parsed.data.error || `HTTP ${response.status}`
                };
            }
            const resultData = { ...parsed.data };
            if (resultData.status === "not_food" || resultData.rejectionReason === "not_food") {
                resultData.status = "not_food";
                resultData.rejectionReason = "not_food";
                resultData.isValidProduce = false;
                resultData.isSupportedProduce = false;
                resultData.isConfident = false;
                resultData.food = null;
                resultData.confidence = null;
                resultData.topCandidates = [];
                resultData.message = resultData.message || "Non-Food Image Detected — Please upload a fruit or vegetable image.";
            } else if (resultData.status === "unknown_produce" || resultData.rejectionReason === "unknown_produce") {
                resultData.topCandidates = [];
            } else if (Number.isFinite(Number(resultData.confidence)) && Number(resultData.confidence) < 0.70) {
                resultData.isConfident = false;
            }
            return {
                success: true,
                ...resultData
            };
        }

        // 3. Upstream returned non-JSON (e.g. HTML proxy error page)
        const isServerErr = response.status >= 500;
        return {
            success: false,
            retryable: isServerErr,
            status: isServerErr ? "service_waking" : "invalid_response",
            httpStatus: isServerErr ? response.status : 503,
            message: "The image recognition service is currently waking up or unavailable. Please try again shortly or select your food from Option B.",
            error: `Non-JSON response (HTTP ${response.status})`
        };

    } catch (err) {
        clearTimeout(timeoutId);

        const isTimeout = err.name === "AbortError" ||
                          err.message?.includes("aborted") ||
                          err.code === "UND_ERR_CONNECT_TIMEOUT" ||
                          err.cause?.code === "UND_ERR_CONNECT_TIMEOUT";

        if (isTimeout) {
            return {
                success: false,
                retryable: true,
                status: "inference_timeout",
                httpStatus: 504,
                message: `Image recognition attempt timed out (${Math.round(timeoutMs / 1000)}s). The vision service may still be waking up — please try again in a few seconds, or select your food in Option B.`,
                error: `Inference timeout (${timeoutMs}ms)`
            };
        }

        const isConnectionError = err.code === "ECONNREFUSED" ||
                                  err.code === "ECONNRESET" ||
                                  err.code === "ENOTFOUND" ||
                                  err.message?.includes("fetch failed");

        if (isConnectionError) {
            return {
                success: false,
                retryable: true,
                status: "inference_unavailable",
                httpStatus: 503,
                message: "The dedicated image recognition service is currently waking up or unreachable. Please try again in 15-20 seconds, or select your food manually in Option B.",
                error: err.message || (err.cause && err.cause.message)
            };
        }

        return {
            success: false,
            retryable: false,
            status: "inference_error",
            httpStatus: 500,
            message: "An unexpected error occurred while communicating with the image recognition service.",
            error: err.message
        };
    }
}

/**
 * Predicts food from an uploaded image file by forwarding it to the vision service.
 * Includes bounded single-shot retry for transient cloud container wake-ups.
 * @param {string} imagePath - Absolute path to temporary uploaded file on disk.
 * @returns {Promise<object>} Prediction outcome or friendly error descriptor.
 */
async function predictFoodImage(imageInput, customFileName, customMimeType, options = {}) {
    const inferenceUrl = getInferenceUrl();

    if (!inferenceUrl) {
        return {
            success: false,
            status: "service_not_configured",
            httpStatus: 503,
            message: "Vision inference service is not configured. Please set the VISION_INFERENCE_URL environment variable or select your food manually in Option B.",
            error: "VISION_INFERENCE_URL environment variable is not defined."
        };
    }

    let fileBuffer;
    let fileName = customFileName || "upload.jpg";
    let mimeType = customMimeType || "image/jpeg";

    if (Buffer.isBuffer(imageInput)) {
        fileBuffer = imageInput;
    } else if (imageInput && Buffer.isBuffer(imageInput.buffer)) {
        fileBuffer = imageInput.buffer;
        fileName = imageInput.originalname || fileName;
        mimeType = imageInput.mimetype || mimeType;
    } else if (typeof imageInput === "string") {
        if (!fs.existsSync(imageInput)) {
            return {
                success: false,
                status: "invalid_file",
                httpStatus: 400,
                message: "Uploaded image file could not be found on server disk.",
                error: "File not found: " + imageInput
            };
        }
        fileBuffer = fs.readFileSync(imageInput);
        fileName = path.basename(imageInput);
        const fileExt = path.extname(imageInput).toLowerCase();
        mimeType = fileExt === ".png" ? "image/png" : (fileExt === ".webp" ? "image/webp" : "image/jpeg");
    } else {
        return {
            success: false,
            status: "invalid_file",
            httpStatus: 400,
            message: "Invalid image input provided.",
            error: "Expected Buffer or file path string."
        };
    }

    const retryConfig = options.retryConfig || getRetryConfig();
    const totalBudgetMs = Number.isFinite(options.totalTimeoutMs) && options.totalTimeoutMs > 0
        ? options.totalTimeoutMs
        : getTimeoutMs();
    const fetchFn = options.fetchFn || fetch;
    const sleepFn = options.sleepFn || ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));

    const startTime = Date.now();
    const deadline = startTime + totalBudgetMs;

    let lastResult = null;
    let attempt = 0;

    while (attempt < retryConfig.maxAttempts) {
        const now = Date.now();
        const remainingBudget = deadline - now;

        // Never start an attempt unless enough time remains for the configured minimum attempt budget
        if (remainingBudget < retryConfig.minAttemptBudgetMs) {
            console.warn(`[Vision Service] Insufficient budget remaining (${remainingBudget}ms < ${retryConfig.minAttemptBudgetMs}ms) for attempt ${attempt + 1}/${retryConfig.maxAttempts}. Terminating retries.`);
            break;
        }

        attempt++;

        // Bound individual attempt timeout strictly by remaining budget, leaving a cushion for abort/event loop cleanup
        const bufferMs = remainingBudget > 500 ? 100 : 0;
        const perAttemptTimeout = Math.min(retryConfig.perAttemptTimeoutMs, Math.max(1, remainingBudget - bufferMs));

        lastResult = await postInferenceAttempt(fileBuffer, fileName, mimeType, inferenceUrl, perAttemptTimeout, fetchFn);

        if (lastResult.success) {
            if (attempt > 1) {
                console.log(`[Vision Service] Inference attempt ${attempt} succeeded after cold-start recovery.`);
            }
            lastResult.attempts = attempt;
            return lastResult;
        }

        // Non-retryable errors (400 Bad Request, 422 Unprocessable, invalid file, etc.) exit immediately!
        if (!lastResult.retryable) {
            lastResult.attempts = attempt;
            return lastResult;
        }

        // If we reached max attempts, do not sleep
        if (attempt >= retryConfig.maxAttempts) {
            break;
        }

        // Calculate next exponential backoff delay
        const delayMs = calculateBackoffDelay(attempt, retryConfig);

        // Check if there is enough budget left after delay to justify waiting
        const remainingAfterDelay = deadline - (Date.now() + delayMs);
        if (remainingAfterDelay < retryConfig.minAttemptBudgetMs) {
            console.warn(`[Vision Service] Remaining time after ${delayMs}ms delay (${remainingAfterDelay}ms) is less than minAttemptBudgetMs (${retryConfig.minAttemptBudgetMs}ms). Terminating retries.`);
            break;
        }

        console.warn(`[Vision Service] Inference attempt ${attempt} failed (${lastResult.status}: ${lastResult.error || lastResult.message}). Backing off for ${delayMs}ms before attempt ${attempt + 1}/${retryConfig.maxAttempts}...`);

        await sleepFn(delayMs);
    }

    const totalElapsedMs = Date.now() - startTime;
    const totalElapsedSec = Math.max(1, Math.round(totalElapsedMs / 1000));
    const configuredLimitSec = Math.max(1, Math.round(totalBudgetMs / 1000));

    if (!lastResult) {
        return {
            success: false,
            retryable: true,
            status: "inference_timeout",
            httpStatus: 504,
            attempts: 0,
            elapsedMs: totalElapsedMs,
            retryAfterSec: 8,
            message: `Image recognition could not be started within the configured time budget (${totalBudgetMs}ms). Please try again in a few moments, or choose your food in Option B.`,
            error: `Insufficient time budget (${totalBudgetMs}ms) to execute initial attempt`
        };
    }

    lastResult.attempts = attempt;
    lastResult.elapsedMs = totalElapsedMs;
    lastResult.retryAfterSec = lastResult.retryAfterSec || 8;

    // Harmonize timeout message with the actual overall elapsed time and attempt history
    if (lastResult.status === "inference_timeout") {
        lastResult.message = `Image recognition timed out after ${totalElapsedSec}s (configured limit: ${configuredLimitSec}s). The vision service may still be waking up — please try again in a few seconds, or select your food in Option B.`;
        lastResult.error = `Inference timeout (${totalElapsedMs}ms elapsed across ${attempt} attempt(s))`;
    }

    return lastResult;
}

/**
 * Returns current configuration status for health checks.
 */
function getVisionStatus() {
    const inferenceUrl = getInferenceUrl();
    return {
        mode: "microservice",
        configured: !!inferenceUrl,
        inferenceUrl: inferenceUrl ? inferenceUrl.replace(/\/\/[^@]*@/, "//***@") : "not_configured",
        timeoutMs: getTimeoutMs()
    };
}

/**
 * Probes the health of the remote vision microservice with a short timeout.
 * Note: A healthy probe does not guarantee immediate inference availability if
 * the container is still finishing internal cold-start initialization.
 */
async function checkVisionHealth() {
    const inferenceUrl = getInferenceUrl();
    if (!inferenceUrl) {
        return { online: false, reason: "VISION_INFERENCE_URL is not set" };
    }

    const timeoutMs = Math.min(getTimeoutMs(), 15000);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const res = await fetch(`${inferenceUrl}/health`, {
            method: "GET",
            signal: controller.signal
        });
        clearTimeout(timeout);
        if (res.ok) {
            const data = await res.json().catch(() => ({}));
            return {
                online: true,
                ...data,
                inferenceReadiness: "Note: Cold-start container wake-up may take up to 20s on first inference request."
            };
        }
        return { online: false, status: res.status };
    } catch (err) {
        clearTimeout(timeout);
        return { online: false, error: err.message };
    }
}

// Keep startVisionWorker as a no-op placeholder for any backwards compatibility
function startVisionWorker() {
    // Intentionally no-op: persistent worker in main process is disabled to protect 512 MB RAM
}

module.exports = {
    predictFoodImage,
    getVisionStatus,
    checkVisionHealth,
    startVisionWorker,
    calculateBackoffDelay,
    DEFAULT_RETRY_CONFIG,
    getRetryConfig,
    RETRYABLE_HTTP_STATUSES
};

