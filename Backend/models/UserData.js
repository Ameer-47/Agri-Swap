const mongoose = require("mongoose");

const VALID_UNITS = ["kg", "g", "litre", "ml", "pieces"];
const VALID_STRATEGIES = ["balanced", "nutrition", "price", "cooking"];
const VALID_SORT_OPTIONS = ["score", "savings", "nutrition", "price"];
const VALID_AVAILABILITY = ["all", "high", "medium"];
const VALID_HORIZONS = [7, 30];
const VALID_PREDICTION_PERIODS = ["7d", "30d"];
const VALID_DATE_RANGES = ["7d", "14d", "30d", "90d", "1y", "all"];
const VALID_HISTORY_FEATURES = ["food_lookup", "image_scan", "substitution", "price_analytics"];

const basketItemSchema = new mongoose.Schema(
    {
        id: {
            type: String,
            required: true,
            trim: true,
            maxlength: 80
        },
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        quantity: {
            type: Number,
            required: true,
            min: 0.001
        },
        unit: {
            type: String,
            enum: VALID_UNITS,
            default: "kg"
        },
        monthlyUsage: {
            type: String,
            trim: true,
            default: "",
            maxlength: 80
        },
        estimatedPrice: {
            type: Number,
            min: 0,
            default: 0
        },
        addedAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    { _id: false }
);

const preferencesSchema = new mongoose.Schema(
    {
        substitutionStrategy: {
            type: String,
            enum: VALID_STRATEGIES,
            default: "balanced"
        },
        substitutionSortBy: {
            type: String,
            enum: VALID_SORT_OPTIONS,
            default: "score"
        },
        substitutionAvailability: {
            type: String,
            enum: VALID_AVAILABILITY,
            default: "all"
        },
        substitutionUnit: {
            type: String,
            enum: VALID_UNITS,
            default: "kg"
        },
        shockHorizonDays: {
            type: Number,
            enum: VALID_HORIZONS,
            default: 7
        },
        preferredCommodity: {
            type: String,
            trim: true,
            default: "Tomato",
            maxlength: 100
        },
        preferredState: {
            type: String,
            trim: true,
            default: "All",
            maxlength: 100
        },
        preferredDistrict: {
            type: String,
            trim: true,
            default: "All",
            maxlength: 100
        },
        preferredMarket: {
            type: String,
            trim: true,
            default: "All",
            maxlength: 100
        },
        pricePredictionPeriod: {
            type: String,
            enum: VALID_PREDICTION_PERIODS,
            default: "7d"
        },
        priceDateRange: {
            type: String,
            enum: VALID_DATE_RANGES,
            default: "30d"
        }
    },
    { _id: false }
);

const savedSubstitutionSchema = new mongoose.Schema(
    {
        id: {
            type: String,
            required: true,
            trim: true,
            maxlength: 80
        },
        originalFood: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        alternative: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        quantity: {
            type: Number,
            min: 0.001,
            default: 1
        },
        unit: {
            type: String,
            enum: VALID_UNITS,
            default: "kg"
        },
        preference: {
            type: String,
            enum: VALID_STRATEGIES,
            default: "balanced"
        },
        ratio: {
            type: Number,
            min: 0,
            default: 1
        },
        matchScore: {
            type: Number,
            min: 0,
            default: 0
        },
        estimatedSavings: {
            type: Number,
            default: 0
        },
        savedAt: {
            type: Date,
            default: Date.now
        }
    },
    { _id: false }
);

const historyEntrySchema = new mongoose.Schema(
    {
        id: {
            type: String,
            required: true,
            trim: true,
            maxlength: 80
        },
        feature: {
            type: String,
            enum: VALID_HISTORY_FEATURES,
            required: true
        },
        query: {
            type: String,
            required: true,
            trim: true,
            maxlength: 120
        },
        detail: {
            type: String,
            trim: true,
            default: "",
            maxlength: 160
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    },
    { _id: false }
);

const userDataSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
            index: true
        },
        basket: {
            type: [basketItemSchema],
            default: []
        },
        monthlyBudget: {
            type: Number,
            min: 0,
            default: 5000
        },
        preferences: {
            type: preferencesSchema,
            default: () => ({})
        },
        savedSubstitutions: {
            type: [savedSubstitutionSchema],
            default: []
        },
        searchHistory: {
            type: [historyEntrySchema],
            default: []
        }
    },
    {
        versionKey: false,
        timestamps: true
    }
);

userDataSchema.methods.toClientObject = function () {
    return {
        basket: Array.isArray(this.basket)
            ? this.basket.map((item) => ({
                  id: item.id,
                  name: item.name,
                  quantity: item.quantity,
                  unit: item.unit,
                  monthlyUsage: item.monthlyUsage,
                  estimatedPrice: item.estimatedPrice,
                  addedAt: item.addedAt,
                  updatedAt: item.updatedAt
              }))
            : [],
        monthlyBudget: Number.isFinite(Number(this.monthlyBudget)) ? Number(this.monthlyBudget) : 5000,
        preferences: {
            substitutionStrategy: this.preferences?.substitutionStrategy || "balanced",
            substitutionSortBy: this.preferences?.substitutionSortBy || "score",
            substitutionAvailability: this.preferences?.substitutionAvailability || "all",
            substitutionUnit: this.preferences?.substitutionUnit || "kg",
            shockHorizonDays: this.preferences?.shockHorizonDays === 30 ? 30 : 7,
            preferredCommodity: this.preferences?.preferredCommodity || "Tomato",
            preferredState: this.preferences?.preferredState || "All",
            preferredDistrict: this.preferences?.preferredDistrict || "All",
            preferredMarket: this.preferences?.preferredMarket || "All",
            pricePredictionPeriod: this.preferences?.pricePredictionPeriod === "30d" ? "30d" : "7d",
            priceDateRange: this.preferences?.priceDateRange || "30d"
        },
        savedSubstitutions: Array.isArray(this.savedSubstitutions)
            ? this.savedSubstitutions.map((s) => ({
                  id: s.id,
                  originalFood: s.originalFood,
                  alternative: s.alternative,
                  quantity: s.quantity,
                  unit: s.unit,
                  preference: s.preference,
                  ratio: s.ratio,
                  matchScore: s.matchScore,
                  estimatedSavings: s.estimatedSavings,
                  savedAt: s.savedAt
              }))
            : [],
        searchHistory: Array.isArray(this.searchHistory)
            ? this.searchHistory.map((h) => ({
                  id: h.id,
                  feature: h.feature,
                  query: h.query,
                  detail: h.detail || "",
                  timestamp: h.timestamp
              }))
            : [],
        updatedAt: this.updatedAt
    };
};

module.exports = mongoose.model("UserData", userDataSchema);
module.exports.VALID_UNITS = VALID_UNITS;
module.exports.VALID_STRATEGIES = VALID_STRATEGIES;
module.exports.VALID_SORT_OPTIONS = VALID_SORT_OPTIONS;
module.exports.VALID_AVAILABILITY = VALID_AVAILABILITY;
module.exports.VALID_HORIZONS = VALID_HORIZONS;
module.exports.VALID_PREDICTION_PERIODS = VALID_PREDICTION_PERIODS;
module.exports.VALID_DATE_RANGES = VALID_DATE_RANGES;
module.exports.VALID_HISTORY_FEATURES = VALID_HISTORY_FEATURES;
