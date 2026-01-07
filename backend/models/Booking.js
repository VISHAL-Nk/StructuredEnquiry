const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    packageName: {
        type: String,
        required: true
    },
    vehicleType: {
        type: String,
        required: true
    },
    bookingDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        default: 'Confirmed'
    }
})

const Booking = mongoose.model('Booking', bookingSchema)

module.exports = Booking
