const express = require("express");
const Event = require("../models/Event");

const router = express.Router();

/**
 * GET /events
 */
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

/**
 * POST /events
 */
router.post("/", async (req, res) => {
  const { title, description, imageUrl } = req.body;

  const event = new Event({
    title,
    description,
    imageUrl
  });

  await event.save();

  res.status(201).json(event);
});

/**
 * PATCH /events/:id
 */
router.patch("/:id", async (req, res) => {
  const updatedEvent = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!updatedEvent) {
    return res.status(404).json({ message: "Event not found" });
  }

  res.json(updatedEvent);
});

/**
 * DELETE /events/:id
 */
router.delete("/:id", async (req, res) => {
  const deletedEvent = await Event.findByIdAndDelete(req.params.id);

  if (!deletedEvent) {
    return res.status(404).json({ message: "Event not found" });
  }

  res.json({ message: "Event deleted" });
});

module.exports = router;
