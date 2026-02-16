import express from "express";
import cors from "cors";
import morgan from "morgan";
import itemsRoutes from "./modules/items/items.routes.js";
import { notFound } from "./middleware/notFound.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/items", itemsRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Vibe Dashboard API is running" });
});

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Vibe Dashboard API" });
});

// 404 & Error Handler
app.use(notFound);
app.use(errorHandler);

export default app;
