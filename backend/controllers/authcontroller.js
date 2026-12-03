const User = require("../models/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age, role, sport } = req.body

    
        // if (!name || !email || !password || !age || !role || !sport) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Please fill all the details"
        //     })
        // }

        const existingUser = await User.findOne({ email })
        console.log(existingUser)

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            })
        }


        const hashedPassword = await bcrypt.hash(password, 10)

        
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
            message: "Registration successful",
            data:newUser
        })

    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        const passwordMatch = await bcrypt.compare(password, user.password)

        if (!passwordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            })
        }

        let selectedRole = ""

        if (role === "organizer") {
            selectedRole = "Organizer"
        }
        else if (role === "teammanager") {
            selectedRole = "Team Manager"
        }
        else if (role === "player") {
            selectedRole = "Player"
        }

        if (user.role !== selectedRole) {
            return res.status(403).json({
                success: false,
                message: "Selected role does not match your registered role"
            })
        }

        const token = jwt.sign(
    {
        id: user._id,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
)

res.status(200).json({
    success: true,
    message: "Login successful",
    role: role,
    token: token
})
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


    const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password")

        res.status(200).json({
            success: true,
            users: users
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch users",
            error: error.message
        })
    }
}


module.exports = { registerUser , loginUser, getAllUsers}