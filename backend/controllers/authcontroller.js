const User = require("../models/user")
const bcrypt = require("bcryptjs")

// User Registration
const registerUser = async (req, res) => {
    try {
        const { name, email, password, age, role, sport } = req.body

        // Check missing details
        if (!name || !email || !password || !age || !role || !sport) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the details"
            })
        }

        // Check duplicate email
        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Store user details
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            age,
            role,
            sport
        })

        await newUser.save()

        res.status(201).json({
            success: true,
            message: "Registration successful"
        })

    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { registerUser }