const mongoose = require("mongoose");
const { dbUrl } = require("../config/env");
const logger = require("../utils/logger");

async function connectDB() {
    if (!dbUrl) {
        logger.warn("[DB] DB_URI belum diisi. Skip koneksi DB.");
        return;
    }

    try {
        await mongoose.connect(dbUrl);
        logger.info("[DB] MongoDB connected");
    } catch (err) {
        logger.error(err, "[DB] MongoDB connection failed");
        // JANGAN exit di langkah 1
        logger.warn("[DB] app tetap jalan tanpa DB (sementara)");
    }
}

module.exports = { connectDB };