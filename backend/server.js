const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const User = require('./models/User')
const Booking = require('./models/Booking')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/vehicleService')

app.post('/register', async (req, res) => {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: 'All fields are required!' 
        })
    }

    const existingUser = await User.findOne({ email: email })
    if (existingUser) {
        return res.status(400).json({ 
            success: false, 
            message: 'Email already registered!' 
        })
    }

    const newUser = new User({
        name: name,
        email: email,
        password: password
    })

    await newUser.save()

    res.json({ 
        success: true, 
        message: 'Registration successful!' 
    })
})

app.post('/login', async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: 'Email and password are required!' 
        })
    }

    const user = await User.findOne({ email: email })
    
    if (!user) {
        return res.status(400).json({ 
            success: false, 
            message: 'User not found! Please register first.' 
        })
    }

    if (user.password !== password) {
        return res.status(400).json({ 
            success: false, 
            message: 'Wrong password! Please try again.' 
        })
    }

    res.json({ 
        success: true, 
        message: 'Login successful!',
        user: { name: user.name, email: user.email }
    })
})

app.post('/bookService', async (req, res) => {
    const { customerName, packageName, vehicleType } = req.body

    if (!customerName || !packageName || !vehicleType) {
        return res.status(400).json({ 
            success: false, 
            message: 'All fields are required!' 
        })
    }

    const newBooking = new Booking({
        customerName: customerName,
        packageName: packageName,
        vehicleType: vehicleType
    })

    await newBooking.save()

    res.json({ 
        success: true, 
        message: 'Service booked successfully! Your booking is confirmed.' 
    })
})

app.listen(5000, () => {
    console.log('Server running on port 5000')
})
