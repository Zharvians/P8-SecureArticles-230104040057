const dotenv = require("dotenv");
dotenv.config();

module.exports = {
    env: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT || 3000),

    dbUrl: process.env.DB_URI || "",

    loglevel: process.env.LOG_LEVEL || "info",
};