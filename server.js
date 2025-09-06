const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Import Models
const User = require("./models/User");
const Booking = require("./models/Booking");

// Import Routes
const authRoutes = require("./routes/auth");
const bookingRoutes = require("./routes/bookingRoutes");

// Use Routes
app.use("/api/auth", authRoutes);
app.use("/api", bookingRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("Hotel Booking Backend is running 🚀");
});

// ---------------- PASSWORD RECOVERY ROUTES ----------------
// Email Transporter - FIXED THE TYPO HERE
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Step 1: Check if email exists
app.post("/api/check-email", async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ exists: false, message: "No account found" });
        res.json({ exists: true });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Step 2: Send verification code
app.post("/api/send-verification", async (req, res) => {
    try {
        const { email } = req.body;
        const code = Math.floor(100000 + Math.random() * 900000).toString();

        await User.updateOne(
            { email },
            { resetCode: code, resetCodeExpiry: Date.now() + 5 * 60 * 1000 }
        );

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Password Reset Verification Code",
            text: `Your verification code is: ${code}`
        });

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: "Error sending code" });
    }
});

// Step 3: Verify code
app.post("/api/verify-code", async (req, res) => {
    try {
        const { email, code } = req.body;
        const user = await User.findOne({ email });

        if (!user || user.resetCode !== code || Date.now() > user.resetCodeExpiry) {
            return res.status(400).json({ valid: false, message: "Invalid or expired code" });
        }

        res.json({ valid: true });
    } catch (err) {
        res.status(500).json({ message: "Verification failed" });
    }
});

// Step 4: Reset password
app.post("/api/reset-password", async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.resetCode = null;
        user.resetCodeExpiry = null;
        
        await user.save();

        res.json({ success: true, message: "Password reset successful" });
    } catch (err) {
        console.error("Password reset error:", err);
        res.status(500).json({ success: false, message: "Password reset failed" });
    }
});

// Step 5: Resend code
app.post("/api/resend-code", async (req, res) => {
    try {
        const { email } = req.body;
        const code = Math.floor(100000 + Math.random() * 900000).toString();

        await User.updateOne(
            { email },
            { resetCode: code, resetCodeExpiry: Date.now() + 5 * 60 * 1000 }
        );

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Resent Verification Code",
            text: `Your new verification code is: ${code}`
        });

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: "Resend failed" });
    }
});

// ---------------- SERVER ----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));