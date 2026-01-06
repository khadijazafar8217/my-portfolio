const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// POST: Save contact message
router.post("/contact", async (req, res) => {
  try {
    console.log("BODY:", req.body);
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
      
    }
    const contact = new contact({
      name,
      email,
      message
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: "Message saved successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

module.exports = router;