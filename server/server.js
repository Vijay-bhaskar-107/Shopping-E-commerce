import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.status(200).send("Welcome to Vijayora Backend!");
});

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Vijayora backend is running successfully!",
  });
});

// Product API routes
app.use("/api/products", productRoutes);

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

// Connect database and start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log("-----------------------------------");
      console.log("       VIJAYORA BACKEND SERVER");
      console.log("-----------------------------------");
      console.log(`Server running at: http://localhost:${PORT}`);
      console.log("MongoDB connection established");
      console.log("Product API routes registered");
      console.log("-----------------------------------");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
