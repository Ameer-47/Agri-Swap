const express = require("express");
const { authenticateToken } = require("../middleware/authMiddleware");
const {
    getUserData,
    replaceBasket,
    addBasketItem,
    updateBasketItem,
    deleteBasketItem,
    clearBasket,
    updatePreferences,
    saveSubstitutionChoice,
    addSearchHistory
} = require("../controllers/userDataController");

const router = express.Router();

// Protect every user-specific route with strict JWT authentication
router.use(authenticateToken);

// GET /api/user/data - Retrieve the authenticated user's persisted state
router.get("/data", getUserData);

// PUT /api/user/data/basket - Save full basket & optional budget
router.put("/data/basket", replaceBasket);

// DELETE /api/user/data/basket - Empty the authenticated user's basket
router.delete("/data/basket", clearBasket);

// POST /api/user/data/basket/items - Add/upsert a single basket item
router.post("/data/basket/items", addBasketItem);

// PUT /api/user/data/basket/items/:itemId - Update an existing basket item
router.put("/data/basket/items/:itemId", updateBasketItem);

// DELETE /api/user/data/basket/items/:itemId - Delete a basket item
router.delete("/data/basket/items/:itemId", deleteBasketItem);

// PATCH /api/user/data/preferences - Save food preferences, filters & budget
router.patch("/data/preferences", updatePreferences);

// POST /api/user/data/substitutions/save - Save a substitution selection
router.post("/data/substitutions/save", saveSubstitutionChoice);

// POST /api/user/data/history - Record user lookup history
router.post("/data/history", addSearchHistory);

module.exports = router;
