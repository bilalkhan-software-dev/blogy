import fs from "fs";

export const loggingMiddleware = (req, res, next) => {
  const logEntry = `TIMESTAMP ${new Date().toISOString()} - ${req.method} ${req.url} IP: ${req.ip}\n`;
  fs.appendFile("logs/app.log", logEntry, (err) => {
    if (err) {
      console.error("Failed to write log:", err);
    }
  });
  next();
};
