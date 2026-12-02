const crypto = require("crypto");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const UserData = require("../models/UserData");
const {
    VALID_UNITS,
    VALID_STRATEGIES,
    VALID_SORT_OPTIONS,
    VALID_AVAILABILITY,
    VALID_HORIZONS,
    VALID_PREDICTION_PERIODS,
    VALID_DATE_RANGES,
    VALID_HISTORY_FEATURES
} = require("../models/UserData");

const MAX_BASKET_ITEMS = 100;
const MAX_SAVED_SUBSTITUTIONS = 30;
const MAX_SEARCH_HISTORY = 25;

/**
 * Prevents cross-user IDOR attempts if a caller supplies a conflicting userId in query/body/params.
 */
function hasConflictingUserId(req, authenticatedUserId) {
    const candidates = [req.query?.userId, req.body?.userId, req.params?.userId]
        .filter((v) => v !== undefined && v !== null && String(v).trim() !== "");

    return candidates.some((candidate) => String(candidate).trim() !== String(authenticatedUserId));
}

function sanitizeString(value, maxLen = 100) {
    if (typeof value !== "string") return "";
    return value.trim().slice(0, maxLen);
}

function sanitizeBasketItem(raw, now = new Date()) {
    if (!raw || typeof raw !== "object") return null;

    const name = sanitizeString(raw.name, 100);
    const quantity = Number(raw.quantity);
    if (!name || !Number.isFinite(quantity) || quantity <= 0) {
        return null;
    }

    const rawUnit = typeof raw.unit === "string" ? raw.unit.trim().toLowerCase() : "kg";
    const unit = VALID_UNITS.includes(rawUnit) ? rawUnit : "kg";

    let monthlyUsage = "";
    if (typeof raw.monthlyUsage === "number" && Number.isFinite(raw.monthlyUsage) && raw.monthlyUsage > 0) {
        monthlyUsage = `${raw.monthlyUsage} ${unit}/month`;
    } else if (typeof raw.monthlyUsage === "string") {
        monthlyUsage = raw.monthlyUsage.trim().slice(0, 80);
    }

    const rawPrice = Number(raw.estimatedPrice);
    const estimatedPrice = Number.isFinite(rawPrice) && rawPrice >= 0 ? Math.round(rawPrice * 100) / 100 : 0;

    const id = sanitizeString(raw.id, 80) || `food-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const addedAt = raw.addedAt ? new Date(raw.addedAt) : now;
    const validAddedAt = Number.isNaN(addedAt.getTime()) ? now : addedAt;

    return {
        id,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        quantity: Math.round(quantity * 1000) / 1000,
        unit,
        monthlyUsage,
        estimatedPrice,
        addedAt: validAddedAt,
        updatedAt: now
    };
}

function sanitizePreferencesPatch(raw = {}) {
    if (!raw || typeof raw !== "object") return {};
    const updateFields = {};

    if (typeof raw.substitutionStrategy === "string" && VALID_STRATEGIES.includes(raw.substitutionStrategy.trim())) {
        updateFields["preferences.substitutionStrategy"] = raw.substitutionStrategy.trim();
    }
    if (typeof raw.substitutionSortBy === "string" && VALID_SORT_OPTIONS.includes(raw.substitutionSortBy.trim())) {
        updateFields["preferences.substitutionSortBy"] = raw.substitutionSortBy.trim();
    }
    if (typeof raw.substitutionAvailability === "string" && VALID_AVAILABILITY.includes(raw.substitutionAvailability.trim())) {
        updateFields["preferences.substitutionAvailability"] = raw.substitutionAvailability.trim();
    }
    if (typeof raw.substitutionUnit === "string" && VALID_UNITS.includes(raw.substitutionUnit.trim().toLowerCase())) {
        updateFields["preferences.substitutionUnit"] = raw.substitutionUnit.trim().toLowerCase();
    }
    if (raw.shockHorizonDays !== undefined) {
        const horizon = Number(raw.shockHorizonDays);
        if (VALID_HORIZONS.includes(horizon)) {
            updateFields["preferences.shockHorizonDays"] = horizon;
        }
    }
    if (typeof raw.preferredCommodity === "string" && raw.preferredCommodity.trim()) {
        updateFields["preferences.preferredCommodity"] = sanitizeString(raw.preferredCommodity, 100);
    }
    if (typeof raw.preferredState === "string") {
        updateFields["preferences.preferredState"] = sanitizeString(raw.preferredState, 100) || "All";
    }
    if (typeof raw.preferredDistrict === "string") {
        updateFields["preferences.preferredDistrict"] = sanitizeString(raw.preferredDistrict, 100) || "All";
    }
    if (typeof raw.preferredMarket === "string") {
        updateFields["preferences.preferredMarket"] = sanitizeString(raw.preferredMarket, 100) || "All";
    }
    if (typeof raw.pricePredictionPeriod === "string" && VALID_PREDICTION_PERIODS.includes(raw.pricePredictionPeriod.trim())) {
        updateFields["preferences.pricePredictionPeriod"] = raw.pricePredictionPeriod.trim();
    }
    if (typeof raw.priceDateRange === "string" && VALID_DATE_RANGES.includes(raw.priceDateRange.trim())) {
        updateFields["preferences.priceDateRange"] = raw.priceDateRange.trim();
    }

    return updateFields;
}

async function ensureUserDataDocument(userId) {
    const objectUserId = new mongoose.Types.ObjectId(userId);
    return UserData.findOneAndUpdate(
        { userId: objectUserId },
        { $setOnInsert: { userId: objectUserId } },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
    );
}

/**
 * GET /api/user/data
 * Loads the authenticated user's full persisted state (empty defaults on first login).
 */
async function getUserData(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot read another user's data."
            });
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable. Please try again later."
            });
        }

        const doc = await ensureUserDataDocument(userId);
        return res.status(200).json({
            success: true,
            user: req.user,
            data: doc.toClientObject()
        });
    } catch (error) {
        console.error("getUserData error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to load user data.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * PUT /api/user/data/basket
 * Persists the authenticated user's complete basket and optional monthlyBudget.
 */
async function replaceBasket(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot modify another user's basket."
            });
        }

        const rawBasket = req.body?.basket;
        if (!Array.isArray(rawBasket)) {
            return res.status(400).json({
                success: false,
                message: "Invalid request: 'basket' must be an array of food items."
            });
        }
        if (rawBasket.length > MAX_BASKET_ITEMS) {
            return res.status(400).json({
                success: false,
                message: `Basket cannot exceed ${MAX_BASKET_ITEMS} items.`
            });
        }

        const now = new Date();
        const sanitizedBasket = [];
        for (const rawItem of rawBasket) {
            const cleanItem = sanitizeBasketItem(rawItem, now);
            if (!cleanItem) {
                return res.status(400).json({
                    success: false,
                    message: "Each basket item must have a valid name and positive quantity."
                });
            }
            sanitizedBasket.push(cleanItem);
        }

        const setFields = { basket: sanitizedBasket };
        if (req.body?.monthlyBudget !== undefined) {
            const parsedBudget = Number(req.body.monthlyBudget);
            if (!Number.isFinite(parsedBudget) || parsedBudget < 0 || parsedBudget > 10000000) {
                return res.status(400).json({
                    success: false,
                    message: "Monthly budget must be a valid non-negative number."
                });
            }
            setFields.monthlyBudget = Math.round(parsedBudget);
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Unable to save basket right now. Database is unavailable."
            });
        }

        const objectUserId = new mongoose.Types.ObjectId(userId);
        const updatedDoc = await UserData.findOneAndUpdate(
            { userId: objectUserId },
            { $set: setFields, $setOnInsert: { userId: objectUserId } },
            { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, runValidators: true }
        );

        return res.status(200).json({
            success: true,
            message: "Basket saved.",
            data: updatedDoc.toClientObject()
        });
    } catch (error) {
        console.error("replaceBasket error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to save basket.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * POST /api/user/data/basket/items
 * Adds or updates a single food item in the authenticated user's MongoDB basket.
 */
async function addBasketItem(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot modify another user's basket."
            });
        }

        const cleanItem = sanitizeBasketItem(req.body?.item || req.body);
        if (!cleanItem) {
            return res.status(400).json({
                success: false,
                message: "Food name and quantity greater than 0 are required."
            });
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Unable to save item right now. Database is unavailable."
            });
        }

        const doc = await ensureUserDataDocument(userId);
        const existingIdx = doc.basket.findIndex((i) => i.id === cleanItem.id);
        if (existingIdx >= 0) {
            doc.basket[existingIdx] = cleanItem;
        } else {
            if (doc.basket.length >= MAX_BASKET_ITEMS) {
                return res.status(400).json({
                    success: false,
                    message: `Basket cannot exceed ${MAX_BASKET_ITEMS} items.`
                });
            }
            doc.basket.unshift(cleanItem);
        }

        await doc.save();

        return res.status(200).json({
            success: true,
            message: "Food item saved.",
            item: cleanItem,
            data: doc.toClientObject()
        });
    } catch (error) {
        console.error("addBasketItem error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to save basket item.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * PUT /api/user/data/basket/items/:itemId
 * Updates a specific item inside the authenticated user's basket.
 */
async function updateBasketItem(req, res) {
    try {
        const userId = req.user?.id;
        const targetItemId = sanitizeString(req.params?.itemId, 80);
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot modify another user's basket."
            });
        }
        if (!targetItemId) {
            return res.status(400).json({ success: false, message: "Item ID is required." });
        }

        const cleanItem = sanitizeBasketItem({ ...(req.body?.item || req.body), id: targetItemId });
        if (!cleanItem) {
            return res.status(400).json({
                success: false,
                message: "Food name and quantity greater than 0 are required."
            });
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable."
            });
        }

        const doc = await ensureUserDataDocument(userId);
        const idx = doc.basket.findIndex((i) => i.id === targetItemId);
        if (idx < 0) {
            return res.status(404).json({
                success: false,
                message: "Basket item not found for this account."
            });
        }

        cleanItem.addedAt = doc.basket[idx].addedAt || cleanItem.addedAt;
        doc.basket[idx] = cleanItem;
        await doc.save();

        return res.status(200).json({
            success: true,
            message: "Basket item updated.",
            data: doc.toClientObject()
        });
    } catch (error) {
        console.error("updateBasketItem error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update basket item.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * DELETE /api/user/data/basket/items/:itemId
 * Deletes a single item from the authenticated user's basket.
 */
async function deleteBasketItem(req, res) {
    try {
        const userId = req.user?.id;
        const targetItemId = sanitizeString(req.params?.itemId, 80);
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot delete another user's item."
            });
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable."
            });
        }

        const doc = await ensureUserDataDocument(userId);
        const initialLen = doc.basket.length;
        doc.basket = doc.basket.filter((item) => item.id !== targetItemId);
        if (doc.basket.length === initialLen) {
            return res.status(404).json({
                success: false,
                message: "Basket item not found for this account."
            });
        }

        await doc.save();

        return res.status(200).json({
            success: true,
            message: "Basket item removed.",
            data: doc.toClientObject()
        });
    } catch (error) {
        console.error("deleteBasketItem error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete basket item.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * DELETE /api/user/data/basket
 * Empties the authenticated user's basket while preserving their budget & preferences.
 */
async function clearBasket(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot clear another user's basket."
            });
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable."
            });
        }

        const objectUserId = new mongoose.Types.ObjectId(userId);
        const updatedDoc = await UserData.findOneAndUpdate(
            { userId: objectUserId },
            { $set: { basket: [] }, $setOnInsert: { userId: objectUserId } },
            { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
        );

        return res.status(200).json({
            success: true,
            message: "Basket cleared.",
            data: updatedDoc.toClientObject()
        });
    } catch (error) {
        console.error("clearBasket error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to clear basket.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * PATCH /api/user/data/preferences
 * Persists user-specific food preferences, market filter settings, and monthlyBudget.
 */
async function updatePreferences(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot modify another user's preferences."
            });
        }

        const rawPrefs = req.body?.preferences && typeof req.body.preferences === "object"
            ? req.body.preferences
            : req.body;
        const setFields = sanitizePreferencesPatch(rawPrefs);

        if (req.body?.monthlyBudget !== undefined) {
            const parsedBudget = Number(req.body.monthlyBudget);
            if (!Number.isFinite(parsedBudget) || parsedBudget < 0 || parsedBudget > 10000000) {
                return res.status(400).json({
                    success: false,
                    message: "Monthly budget must be a valid non-negative number."
                });
            }
            setFields.monthlyBudget = Math.round(parsedBudget);
        }

        if (Object.keys(setFields).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid preference fields provided."
            });
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable."
            });
        }

        const objectUserId = new mongoose.Types.ObjectId(userId);
        const updatedDoc = await UserData.findOneAndUpdate(
            { userId: objectUserId },
            { $set: setFields, $setOnInsert: { userId: objectUserId } },
            { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, runValidators: true }
        );

        return res.status(200).json({
            success: true,
            message: "Preferences saved.",
            data: updatedDoc.toClientObject()
        });
    } catch (error) {
        console.error("updatePreferences error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to save preferences.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * POST /api/user/data/substitutions/save
 * Saves a user's chosen substitution pairing (deduplicated & capped).
 */
async function saveSubstitutionChoice(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot modify another user's saved choices."
            });
        }

        const originalFood = sanitizeString(req.body?.originalFood, 100);
        const alternative = sanitizeString(req.body?.alternative, 100);
        if (!originalFood || !alternative) {
            return res.status(400).json({
                success: false,
                message: "Both originalFood and alternative are required."
            });
        }

        const rawUnit = typeof req.body?.unit === "string" ? req.body.unit.trim().toLowerCase() : "kg";
        const rawPref = typeof req.body?.preference === "string" ? req.body.preference.trim() : "balanced";
        const quantity = Number(req.body?.quantity);
        const ratio = Number(req.body?.ratio);
        const matchScore = Number(req.body?.matchScore);
        const estimatedSavings = Number(req.body?.estimatedSavings);

        const entry = {
            id: `sub-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
            originalFood,
            alternative,
            quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
            unit: VALID_UNITS.includes(rawUnit) ? rawUnit : "kg",
            preference: VALID_STRATEGIES.includes(rawPref) ? rawPref : "balanced",
            ratio: Number.isFinite(ratio) && ratio >= 0 ? ratio : 1,
            matchScore: Number.isFinite(matchScore) && matchScore >= 0 ? matchScore : 0,
            estimatedSavings: Number.isFinite(estimatedSavings) ? estimatedSavings : 0,
            savedAt: new Date()
        };

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable."
            });
        }

        const doc = await ensureUserDataDocument(userId);
        const filtered = doc.savedSubstitutions.filter(
            (s) =>
                !(
                    s.originalFood.toLowerCase() === originalFood.toLowerCase() &&
                    s.alternative.toLowerCase() === alternative.toLowerCase()
                )
        );
        doc.savedSubstitutions = [entry, ...filtered].slice(0, MAX_SAVED_SUBSTITUTIONS);
        await doc.save();

        return res.status(200).json({
            success: true,
            message: "Substitution choice saved.",
            data: doc.toClientObject()
        });
    } catch (error) {
        console.error("saveSubstitutionChoice error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to save substitution choice.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

/**
 * POST /api/user/data/history
 * Appends a search/inspection activity entry scoped strictly to the authenticated user.
 */
async function addSearchHistory(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId || !mongoose.isValidObjectId(userId)) {
            return res.status(401).json({ success: false, message: "Invalid authenticated user." });
        }
        if (hasConflictingUserId(req, userId)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: cannot modify another user's history."
            });
        }

        const feature = typeof req.body?.feature === "string" ? req.body.feature.trim() : "";
        const query = sanitizeString(req.body?.query, 120);
        const detail = sanitizeString(req.body?.detail, 160);

        if (!VALID_HISTORY_FEATURES.includes(feature) || !query) {
            return res.status(400).json({
                success: false,
                message: "Valid feature and query are required for history."
            });
        }

        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable."
            });
        }

        const entry = {
            id: `hist-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
            feature,
            query,
            detail,
            timestamp: new Date()
        };

        const doc = await ensureUserDataDocument(userId);
        const withoutDup = doc.searchHistory.filter(
            (h) => !(h.feature === feature && h.query.toLowerCase() === query.toLowerCase())
        );
        doc.searchHistory = [entry, ...withoutDup].slice(0, MAX_SEARCH_HISTORY);
        await doc.save();

        return res.status(200).json({
            success: true,
            data: doc.toClientObject()
        });
    } catch (error) {
        console.error("addSearchHistory error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to record user history.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

module.exports = {
    getUserData,
    replaceBasket,
    addBasketItem,
    updateBasketItem,
    deleteBasketItem,
    clearBasket,
    updatePreferences,
    saveSubstitutionChoice,
    addSearchHistory
};
