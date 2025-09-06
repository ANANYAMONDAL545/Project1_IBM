const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/User");

// Signup Route
router.post("/signup", async (req, res) => {
    const { email, password } = req.body;
    console.log("font end request data : ",email,password)
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists ❌" });
        }

        const newUser = new User({ email, password });
        await newUser.save();
        res.json({ message: "Signup successful 🎉" });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// Login Route
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials ❌" });
        }

        const isMatch = await user.comparePassword(password);
        if (isMatch) {
            res.json({ message: "Login successful ✅" });
        } else {
            res.status(400).json({ message: "Invalid credentials ❌" });
        }
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});
router.post("/resetpas", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user) {
            const update=await User.findOneAndUpdate(
                {
                    email:email
                },
                {$set: {password:await bcrypt.hash(password, 10)}},
                {new:true}
            )
            res.json({message:"password update successfylly",data:update})
        }
        else{
            res.status(400).json({message:"User not present to change password"});
        }
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;