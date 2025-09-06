const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// ✅ Create new booking with validation
router.post("/bookings", async (req, res) => {
    try {
        console.log("📩 Incoming booking data:", req.body);  // ✅ Debug line

        const bookingData = req.body;

        // Validate required fields
        const requiredFields = ['name', 'email', 'phone', 'checkIn', 'checkOut', 'noOfMembers', 'hotelName'];
        const missingFields = requiredFields.filter(field => !bookingData[field]);

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                error: `Missing required fields: ${missingFields.join(', ')}`
            });
        }

        // Set default status if not provided
        if (!bookingData.status) {
            bookingData.status = "Paid";
        }

        // Set payment status if not provided
        if (!bookingData.payment) {
            bookingData.payment = {
                status: "paid",
                amount: bookingData.total || 0,
                currency: "INR"
            };
        }

        const booking = new Booking(bookingData);
        await booking.save();

        res.status(201).json({
            success: true,
            message: "✅ Booking created successfully!",
            bookingId: booking._id,
            booking
        });
    } catch (err) {
        console.error("❌ Booking error:", err.message);
        res.status(400).json({ success: false, error: err.message });
    }
});

// ✅ Get all bookings (for admin)
router.get("/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.json({ success: true, bookings });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ✅ Get single booking by ID
router.get("/bookings/:id", async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
        res.json({ success: true, booking });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;