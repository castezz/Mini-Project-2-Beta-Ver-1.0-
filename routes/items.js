import express from "express";
import Item from "../models/item.js";

const router = express.Router();

// POST /api/items - create a new item
router.post("/", async (req, res) => {
  try {
    const { name, sku, quantity, price, description } = req.body;

    // Create a new item instance using the data sent in the request
    const newItem = new Item({
      name,
      sku,
      quantity,
      price,
      description,
    });

    // Save the new item to the database
    const savedItem = await newItem.save();

    // Respond with the saved item and 201 status (created)
    res.status(201).json(savedItem);
  } catch (error) {
    // If validation or any other error occurs, send a 400 error with the message
    res.status(400).json({ message: error.message });
  }
});

export default router;
