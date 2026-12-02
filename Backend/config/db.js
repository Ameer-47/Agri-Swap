const mongoose = require("mongoose");

let activeConnectPromise = null;

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState === 1) {
            return true;
        }
        if (!process.env.MONGO_URI) {
            console.warn("⚠️ [WARN] MONGO_URI is not set. Running in database-disconnected mode.");
            return false;
        }

        if (activeConnectPromise) {
            return activeConnectPromise;
        }

        activeConnectPromise = mongoose
            .connect(process.env.MONGO_URI, {
                dbName: "agri_swap",
                serverSelectionTimeoutMS: 5000
            })
            .then(() => {
                console.log("MongoDB connected");
                return true;
            })
            .catch((error) => {
                console.warn("⚠️ [WARN] MongoDB connection failed:", error.message);
                console.warn("⚠️ [WARN] Local Price Analytics, DuckDB dataset queries, and LSTM inference will continue operating normally without MongoDB.");
                return false;
            })
            .finally(() => {
                activeConnectPromise = null;
            });

        return activeConnectPromise;
    } catch (error) {
        activeConnectPromise = null;
        console.warn("⚠️ [WARN] MongoDB connection failed:", error.message);
        return false;
    }
};

/**
 * Ensures MongoDB Atlas is connected before user/account persistence operations.
 */
connectDB.ensureDatabaseReady = async () => {
    if (mongoose.connection.readyState === 1) {
        return true;
    }
    if (mongoose.connection.readyState === 2) {
        try {
            await Promise.race([
                mongoose.connection.asPromise(),
                new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 5000))
            ]);
            return mongoose.connection.readyState === 1;
        } catch {
            return false;
        }
    }
    return connectDB();
};

module.exports = connectDB;