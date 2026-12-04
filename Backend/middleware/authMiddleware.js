const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");
const connectDB = require("../config/db");

/**
 * Extracts the Bearer token from the HTTP Authorization header.
 */
function extractBearerToken(req) {
    const authHeader = req.headers?.authorization;
    if (typeof authHeader !== "string") {
        return null;
    }
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    return match ? match[1].trim() : null;
}

/**
 * Express middleware verifying a signed JWT token and attaching req.user.
 */
async function authenticateToken(req, res, next) {
    const token = extractBearerToken(req);
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication token is required."
        });
    }

    const rawJwtSecret = typeof process.env.JWT_SECRET === "string" ? process.env.JWT_SECRET.trim() : "";
    const jwtSecret =
        (rawJwtSecret.startsWith('"') && rawJwtSecret.endsWith('"')) ||
        (rawJwtSecret.startsWith("'") && rawJwtSecret.endsWith("'"))
            ? rawJwtSecret.slice(1, -1).trim()
            : rawJwtSecret;
    if (!jwtSecret) {
        return res.status(500).json({
            success: false,
            message: "JWT authentication is not configured on the server."
        });
    }

    let decoded;
    try {
        decoded = jwt.verify(token, jwtSecret);
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Authentication token has expired. Please sign in again."
            });
        }
        return res.status(401).json({
            success: false,
            message: "Invalid authentication token."
        });
    }

    const userId = decoded.sub || decoded.id;
    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Invalid authentication token payload."
        });
    }

    try {
        const dbReady = await connectDB.ensureDatabaseReady();
        if (!dbReady || mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                success: false,
                message: "Database service is temporarily unavailable. Please try again later."
            });
        }

        const user = await User.findById(userId).select("name email role avatar authProviders createdAt");
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Account associated with this token no longer exists."
            });
        }
        req.user = user.toSafeObject();
        return next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to authenticate user token.",
            error: process.env.NODE_ENV === "production" ? undefined : error.message
        });
    }
}

module.exports = {
    authenticateToken,
    extractBearerToken
};
