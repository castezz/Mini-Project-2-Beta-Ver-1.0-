import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import itemsRouter from "./routes/items.js";

dotenv.config();
connectDB();

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Use the items routes under /api/items
app.use("/api/items", itemsRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
