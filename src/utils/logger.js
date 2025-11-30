const pino = require("pino");
const { loglevel, env } = require("../config/env");

const logger = pino({
    level: loglevel,
    transport:
        env === "development"
            ? {
                  target: "pino-pretty",
                  options: { colorize: true, translateTime: "SYS:standard" },
              }
            : undefined,
});

module.exports = logger;