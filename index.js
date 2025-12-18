import express from "express";
import database from "./config/database.js";
import dotenv from "dotenv";
import AuthRoutes from "./routes/AuthRoutes.js";
import UserRoutes from "./routes/UserRoutes.js";
import { authenticate, authorize } from "./middleware/Auth.js";
import { loggingMiddleware } from "./middleware/logging.js";
import BlogRoutes from "./routes/BlogRoutes.js";

const app = express();

// Set up Global configuration access
dotenv.config();

// Connect to MongoDB
const MONGODB_URI = process.env.MONGO_URI;
try {
  await database.connect(MONGODB_URI);
} catch (error) {
  console.error("Failed to connect to MongoDB:", error);
  process.exit(1);
}

/*
 * Start Express Server
 */
const server = app.listen(process.env.PORT, () => {
  console.log(`✅ NodeJS Server Started On PORT: ${process.env.PORT}`);
  console.log(`🌐 Server URL: http://localhost:${process.env.PORT}`);
});

/*
 * Handle server errors
 */
server.on("error", (error) => {
  console.error("❌ Server Error:", error);
  process.exit(1);
});

/* Auth Routes => User Routes */
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(loggingMiddleware);

app.use("/api/auth", AuthRoutes);
app.use("/api/users", UserRoutes);
app.use("/api/blogs", BlogRoutes);

/* Blog Routes */
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Blog Application!" });
});

// Health Check Endpoint
app.get("/health", (req, res) => {
  const dbStatus = database.getConnection()?.readyState === 1 ? "UP" : "DOWN";
  res.status(200).json({
    status: "UP",
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});
