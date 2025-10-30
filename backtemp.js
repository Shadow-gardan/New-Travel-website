import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory storage
const bookings = [];
const contacts = [];
const subscribers = [];

app.get("/", (_, res) => res.send("🌿 Escapes Uttarakhand backend running"));

// Booking endpoint
app.post("/api/bookings", (req, res) => {
  const { name, email, phone, destination, message } = req.body;
  if (!name || !email || !phone || !destination) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }
  const newBooking = { id: Date.now(), name, email, phone, destination, message };
  bookings.push(newBooking);
  res.json({ success: true, message: "Booking saved (test mode)", data: newBooking });
});

// Contact endpoint
app.post("/api/contacts", (req, res) => {
  const { name, email, message } = req.body;
  if (!email || !message) {
    return res.status(400).json({ success: false, message: "Email and message required" });
  }
  const newContact = { id: Date.now(), name, email, message };
  contacts.push(newContact);
  res.json({ success: true, message: "Contact message stored (test mode)", data: newContact });
});

// Subscribe endpoint
app.post("/api/subscribe", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: "Email required" });

  if (subscribers.find(s => s.email === email)) {
    return res.status(400).json({ success: false, message: "Already subscribed" });
  }
  const newSub = { id: Date.now(), email };
  subscribers.push(newSub);
  res.json({ success: true, message: "Subscribed successfully (test mode)", data: newSub });
});

// Admin view endpoints
app.get("/api/bookings", (_, res) => res.json(bookings));
app.get("/api/contacts", (_, res) => res.json(contacts));
app.get("/api/subscribers", (_, res) => res.json(subscribers));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));

const express = require("express");
const router = express.Router();
const Hotel = require("../models/Hotel");

// Create a new hotel
router.post("/", async (req, res) => {
  try {
    const { name, location, description, price, imageUrl, rating } = req.body;
    const hotel = await Hotel.create({ name, location, description, price, imageUrl, rating });
    res.status(201).json({ success: true, message: "Hotel added successfully", data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all hotels
router.get("/", async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    res.json({ success: true, count: hotels.length, data: hotels });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single hotel by ID
router.get("/:id", async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ success: false, message: "Hotel not found" });
    res.json({ success: true, data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update a hotel
router.put("/:id", async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!hotel) return res.status(404).json({ success: false, message: "Hotel not found" });
    res.json({ success: true, message: "Hotel updated successfully", data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete a hotel
router.delete("/:id", async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndDelete(req.params.id);
    if (!hotel) return res.status(404).json({ success: false, message: "Hotel not found" });
    res.json({ success: true, message: "Hotel deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
