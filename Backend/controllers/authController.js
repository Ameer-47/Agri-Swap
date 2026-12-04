const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const VALID_GOOGLE_ISSUERS = new Set(["https://accounts.google.com", "accounts.google.com"]);

/**
 * Validates standard email syntax including non-empty domain labels and valid TLD length.
 */
function isValidEmailFormat(rawEmail) {
    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
        return false;
    }
    const parts = rawEmail.split("@");
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        return false;
    }
    const domain = parts[1];
    if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) {
        return false;
    }
    const labels = domain.split(".");
    if (labels.some((label) => !label) || labels[labels.length - 1].length < 2) {
        return false;
    }
    return true;
}

let cachedGoogleClient = null;
let cachedGoogleClientId = null;

/**
 * Trims an environment variable string and strips matching surrounding quotes.
 */
function sanitizeEnvValue(raw) {
    if (typeof raw !== "string") {
        return "";
    }
    const trimmed = raw.trim();
    if (
        (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
        (trimmed.startsWith("'") && trimmed.endsWith("'"))
    ) {
        return trimmed.slice(1, -1).trim();
    }
    return trimmed;
}

/**
 * Resolves configured Google OAuth Client ID (supporting fallback env aliases) or returns null if unset.
 */
function getGoogleClientId() {
    const clientId =
        sanitizeEnvValue(process.env.GOOGLE_CLIENT_ID) ||
        sanitizeEnvValue(process.env.GOOGLE_OAUTH_CLIENT_ID) ||
        sanitizeEnvValue(process.env.VITE_GOOGLE_CLIENT_ID);
    return clientId || null;
}

/**
 * Returns a memoized OAuth2Client bound to the active Google Client ID.
 */
function getGoogleOAuthClient(clientId) {
    if (!cachedGoogleClient || cachedGoogleClientId !== clientId) {
        cachedGoogleClient = new OAuth2Client(clientId);
        cachedGoogleClientId = clientId;
    }
    return cachedGoogleClient;
}

/**
 * Resolves JWT signing configuration or returns null if JWT_SECRET is missing.
 */
function getJwtConfig() {
    const secret = sanitizeEnvValue(process.env.JWT_SECRET);
    if (!secret) {
        return null;
    }
    const expiresIn = sanitizeEnvValue(process.env.JWT_EXPIRES_IN) || "7d";
    return { secret, expiresIn };
}

/**
 * Generates a signed JWT access token for an authenticated user.
 */
function generateAccessToken(user, jwtConfig) {
    const payload = {
        sub: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role
    };
    return jwt.sign(payload, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
}

/**
 * Finds a user document by normalized email (fast indexed lookup first,
 * falling back to case/whitespace-insensitive regex for any unnormalized legacy docs).
 */
async function findUserByNormalizedEmail(normalizedEmail, { includePassword = false } = {}) {
    const exactQuery = User.findOne({ email: normalizedEmail });
    if (includePassword) {
        exactQuery.select("+password");
    }
    const exactMatch = await exactQuery;
    if (exactMatch) {
        return exactMatch;
    }

    const escaped = normalizedEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const fallbackQuery = User.findOne({
        email: { $regex: new RegExp(`^\\s*${escaped}\\s*$`, "i") }
    });
    if (includePassword) {
        fallbackQuery.select("+password");
    }
    return fallbackQuery;
}

/**
 * Ensures MongoDB is actively connected before executing User queries.
 */
async function ensureDatabaseReady() {
    if (mongoose.connection.readyState === 1) {
        return true;
    }
    if (mongoose.connection.readyState === 2) {
        try {
            await Promise.race([
                mongoose.connection.asPromise(),
                new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 4000))
            ]);
            return mongoose.connection.readyState === 1;
        } catch {
            return false;
        }
    }
    return false;
}

/**
 * Validates signup payload fields consistently with frontend constraints.
 */
function validateSignupInput(body) {
    const errors = {};
    const rawName = typeof body?.name === "string" ? body.name.trim() : "";
    const rawEmail = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const hasConfirm = body?.confirmPassword !== undefined;
    const confirmPassword = typeof body?.confirmPassword === "string" ? body.confirmPassword : "";

    if (!rawName) {
        errors.name = "Full name is required.";
    } else if (rawName.length < 2) {
        errors.name = "Full name must be at least 2 characters.";
    } else if (rawName.length > 80) {
        errors.name = "Full name cannot exceed 80 characters.";
    }

    if (!rawEmail) {
        errors.email = "Please enter your email address.";
    } else if (!isValidEmailFormat(rawEmail)) {
        errors.email = "Please enter a valid email address.";
    }

    if (!password) {
        errors.password = "Please enter your password.";
    } else if (password.length < MIN_PASSWORD_LENGTH) {
        errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    } else if (password.length > MAX_PASSWORD_LENGTH) {
        errors.password = `Password cannot exceed ${MAX_PASSWORD_LENGTH} characters.`;
    } else if (!/[A-Z]/.test(password)) {
        errors.password = "Password must include at least one uppercase letter.";
    } else if (!/[a-z]/.test(password)) {
        errors.password = "Password must include at least one lowercase letter.";
    } else if (!/[0-9]/.test(password)) {
        errors.password = "Password must include at least one number.";
    } else if (!/[^A-Za-z0-9\s]/.test(password)) {
        errors.password = "Password must include at least one special character.";
    }

    if (hasConfirm && !confirmPassword) {
        errors.confirmPassword = "Please confirm your password.";
    } else if (hasConfirm && confirmPassword !== password) {
        errors.confirmPassword = "Passwords do not match.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
        sanitized: { name: rawName, email: rawEmail, password }
    };
}

/**
 * Validates login payload fields separately for email and password.
 */
function validateLoginInput(body) {
    const errors = {};
    const rawEmail = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!rawEmail) {
        errors.email = "Please enter your email address.";
    } else if (!isValidEmailFormat(rawEmail)) {
        errors.email = "Please enter a valid email address.";
    }

    if (!password) {
        errors.password = "Please enter your password.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
        sanitized: { email: rawEmail, password }
    };
}

/**
 * POST /api/auth/signup
 * Registers a new user with bcrypt password hashing and issues a JWT token.
 */
async function signup(req, res) {
    try {
        const { isValid, errors, sanitized } = validateSignupInput(req.body);
        if (!isValid) {
            return res.status(400).json({
                success: false,
                code: "VALIDATION_ERROR",
                message: Object.values(errors)[0] || "Invalid signup details provided.",
                errors
            });
        }

        const jwtConfig = getJwtConfig();
        if (!jwtConfig) {
            return res.status(500).json({
                success: false,
                code: "SERVER_ERROR",
                message: "JWT authentication is not configured on the server."
            });
        }

        const dbReady = await ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                code: "SERVER_UNAVAILABLE",
                message: "Unable to connect to the server. Please try again later."
            });
        }

        const existingUser = await findUserByNormalizedEmail(sanitized.email);
        if (existingUser) {
            return res.status(409).json({
                success: false,
                code: "EMAIL_ALREADY_REGISTERED",
                message: "An account with this email already exists. Please sign in or use a different email.",
                errors: { email: "This email is already registered. Please sign in instead." }
            });
        }

        const user = await User.create({
            name: sanitized.name,
            email: sanitized.email,
            password: sanitized.password,
            authProviders: ["local"]
        });

        const token = generateAccessToken(user, jwtConfig);

        return res.status(201).json({
            success: true,
            message: "Account created successfully.",
            token,
            expiresIn: jwtConfig.expiresIn,
            user: user.toSafeObject()
        });
    } catch (error) {
        if (error?.code === 11000) {
            return res.status(409).json({
                success: false,
                code: "EMAIL_ALREADY_REGISTERED",
                message: "An account with this email already exists. Please sign in or use a different email.",
                errors: { email: "This email is already registered. Please sign in instead." }
            });
        }
        if (error?.name === "ValidationError") {
            const fieldErrors = {};
            for (const [field, errObj] of Object.entries(error.errors || {})) {
                fieldErrors[field] = errObj.message;
            }
            return res.status(400).json({
                success: false,
                code: "VALIDATION_ERROR",
                message: Object.values(fieldErrors)[0] || "Validation failed.",
                errors: fieldErrors
            });
        }
        console.error("Signup error:", error);
        return res.status(500).json({
            success: false,
            code: "SERVER_ERROR",
            message: "Unable to connect to the server. Please try again later.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * POST /api/auth/login
 * Authenticates an existing user with email + password and issues a JWT token.
 */
async function login(req, res) {
    try {
        const { isValid, errors, sanitized } = validateLoginInput(req.body);
        if (!isValid) {
            const validationCode =
                errors.email === "Please enter your email address."
                    ? "EMAIL_REQUIRED"
                    : errors.email
                    ? "INVALID_EMAIL_FORMAT"
                    : "PASSWORD_REQUIRED";

            return res.status(400).json({
                success: false,
                code: validationCode,
                message: errors.email || errors.password || "Please check your email and password.",
                errors
            });
        }

        const jwtConfig = getJwtConfig();
        if (!jwtConfig) {
            return res.status(500).json({
                success: false,
                code: "SERVER_ERROR",
                message: "JWT authentication is not configured on the server."
            });
        }

        const dbReady = await ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                code: "SERVER_UNAVAILABLE",
                message: "Unable to connect to the server. Please try again later."
            });
        }

        const user = await findUserByNormalizedEmail(sanitized.email, { includePassword: true });
        if (!user) {
            return res.status(404).json({
                success: false,
                code: "EMAIL_NOT_REGISTERED",
                message: "This email is not registered. Please create an account.",
                errors: {
                    email: "This email is not registered. Please create an account."
                }
            });
        }

        if (!user.password) {
            const usesGoogle = Array.isArray(user.authProviders) && user.authProviders.includes("google");
            if (usesGoogle) {
                const googleMsg = "This account uses Google Sign-In and has no password set. Please click \"Continue with Google\" to sign in.";
                return res.status(401).json({
                    success: false,
                    code: "GOOGLE_ONLY_ACCOUNT",
                    message: googleMsg,
                    errors: { email: googleMsg }
                });
            }
            return res.status(401).json({
                success: false,
                code: "INCORRECT_PASSWORD",
                message: "Incorrect password. Please try again.",
                errors: {
                    password: "Incorrect password. Please try again."
                }
            });
        }

        const passwordMatches =
            sanitized.password.length <= MAX_PASSWORD_LENGTH &&
            (await user.comparePassword(sanitized.password));

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                code: "INCORRECT_PASSWORD",
                message: "Incorrect password. Please try again.",
                errors: {
                    password: "Incorrect password. Please try again."
                }
            });
        }

        const token = generateAccessToken(user, jwtConfig);

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            expiresIn: jwtConfig.expiresIn,
            user: user.toSafeObject()
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({
            success: false,
            code: "SERVER_ERROR",
            message: "Unable to connect to the server. Please try again later.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * Links an existing User document with a verified Google account without overwriting
 * existing credentials (password hash, role, or display name).
 */
async function findOrLinkGoogleUser(googleProfile) {
    const { sub: googleId, email: verifiedEmail, name, givenName, avatar } = googleProfile;

    const existingByGoogleId = await User.findOne({ googleId });
    if (existingByGoogleId) {
        let updated = false;
        const providers = Array.isArray(existingByGoogleId.authProviders) && existingByGoogleId.authProviders.length > 0
            ? [...existingByGoogleId.authProviders]
            : ["google"];
        if (!providers.includes("google")) {
            providers.push("google");
            existingByGoogleId.authProviders = providers;
            updated = true;
        }
        if (!existingByGoogleId.avatar && avatar) {
            existingByGoogleId.avatar = avatar;
            updated = true;
        }
        if (updated) {
            await existingByGoogleId.save();
        }
        return { user: existingByGoogleId, isNewUser: false };
    }

    const existingByEmail = await findUserByNormalizedEmail(verifiedEmail);
    if (existingByEmail) {
        if (existingByEmail.googleId && existingByEmail.googleId !== googleId) {
            const conflictError = new Error("An account with this email is already linked to a different Google account.");
            conflictError.statusCode = 409;
            throw conflictError;
        }

        const providers = Array.isArray(existingByEmail.authProviders) && existingByEmail.authProviders.length > 0
            ? [...existingByEmail.authProviders]
            : ["local"];
        if (!providers.includes("google")) {
            providers.push("google");
            existingByEmail.authProviders = providers;
        }
        existingByEmail.googleId = googleId;
        if (!existingByEmail.avatar && avatar) {
            existingByEmail.avatar = avatar;
        }
        await existingByEmail.save();
        return { user: existingByEmail, isNewUser: false };
    }

    const preferredName = (name && name.length >= 2)
        ? name
        : (givenName && givenName.length >= 2)
        ? givenName
        : verifiedEmail.split("@")[0];
    const safeName = preferredName.length >= 2 ? preferredName.slice(0, 80) : "AgriSwap User";

    const newUser = await User.create({
        name: safeName,
        email: verifiedEmail,
        googleId,
        authProviders: ["google"],
        avatar: avatar || undefined
    });
    return { user: newUser, isNewUser: true };
}

/**
 * POST /api/auth/google
 * Verifies a Google ID token via google-auth-library and issues a backend JWT token.
 */
async function googleLogin(req, res) {
    try {
        const rawToken = typeof req.body?.credential === "string"
            ? req.body.credential.trim()
            : typeof req.body?.idToken === "string"
            ? req.body.idToken.trim()
            : "";

        if (!rawToken) {
            return res.status(400).json({
                success: false,
                message: "Google ID token is required."
            });
        }

        const googleClientId = getGoogleClientId();
        if (!googleClientId) {
            console.warn("⚠️ [AUTH] Google Sign-In rejected: GOOGLE_CLIENT_ID is missing in server environment.");
            return res.status(500).json({
                success: false,
                message: "Google Sign-In is not configured on the server."
            });
        }

        const jwtConfig = getJwtConfig();
        if (!jwtConfig) {
            return res.status(500).json({
                success: false,
                message: "JWT authentication is not configured on the server."
            });
        }

        const dbReady = await ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable. Please ensure MongoDB is connected."
            });
        }

        let payload;
        try {
            const oauthClient = getGoogleOAuthClient(googleClientId);
            const ticket = await oauthClient.verifyIdToken({
                idToken: rawToken,
                audience: googleClientId
            });
            payload = ticket.getPayload();
        } catch {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired Google Sign-In token. Please try again."
            });
        }

        if (!payload || payload.aud !== googleClientId || !VALID_GOOGLE_ISSUERS.has(payload.iss)) {
            return res.status(401).json({
                success: false,
                message: "Google Sign-In token validation failed."
            });
        }

        const googleId = typeof payload.sub === "string" ? payload.sub.trim() : "";
        const verifiedEmail = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";

        if (!googleId || !verifiedEmail || !EMAIL_REGEX.test(verifiedEmail) || payload.email_verified !== true) {
            return res.status(401).json({
                success: false,
                message: "Google account must have a verified email address."
            });
        }

        const { user, isNewUser } = await findOrLinkGoogleUser({
            sub: googleId,
            email: verifiedEmail,
            name: typeof payload.name === "string" ? payload.name.trim() : "",
            givenName: typeof payload.given_name === "string" ? payload.given_name.trim() : "",
            avatar: typeof payload.picture === "string" ? payload.picture.trim() : ""
        });

        const token = generateAccessToken(user, jwtConfig);

        return res.status(200).json({
            success: true,
            message: isNewUser ? "Account created and signed in with Google." : "Signed in with Google.",
            token,
            expiresIn: jwtConfig.expiresIn,
            user: user.toSafeObject()
        });
    } catch (error) {
        if (error?.statusCode === 409) {
            return res.status(409).json({
                success: false,
                message: error.message
            });
        }
        if (error?.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account conflict occurred during Google Sign-In. Please retry."
            });
        }
        console.error("Google Sign-In error:", error?.message || "Unexpected error");
        return res.status(500).json({
            success: false,
            message: "Failed to verify Google Sign-In. Please try again later.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * GET /api/auth/me
 * Protected route returning the currently authenticated user profile from JWT.
 */
async function getCurrentUser(req, res) {
    return res.status(200).json({
        success: true,
        user: req.user
    });
}

module.exports = {
    signup,
    login,
    googleLogin,
    getCurrentUser,
    getGoogleClientId
};
