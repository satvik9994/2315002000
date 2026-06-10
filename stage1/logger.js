// Logging Middleware — replace with your Pre-Test Setup logger
const log = (level, msg) =>
  console.log(`[${new Date().toISOString()}] [${level}] ${msg}`);

module.exports = {
  info: (msg) => log("INFO", msg),
  warn: (msg) => log("WARN", msg),
  error: (msg) => log("ERROR", msg),
};
