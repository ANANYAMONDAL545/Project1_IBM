const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    altPhone: String,
    rooms: Number,
    adults: Number,
    children: Number,
    documents: String,
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    noOfMembers: { type: Number, required: true },
    hotelName: { type: String, required: true },
    location: String,
    pricePerNight: Number,
    total: Number,
    status: String,
    payment: Object
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);