
const User = require("../models/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


const registerUser = async (req, res) => {
    try {
        const { name, email, password, age, role, sport } = req.body

        if (!name || !email || !password || !age || !role || !sport) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the details"
            })
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({
            name,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            age,
            role,
            sport
        })

        await newUser.save()

        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
                sport: newUser.sport
            }
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}



const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body

        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Email, password and role are required"
            })
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }


        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        )

        if (!passwordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            })
        }


        const roleMap = {
            organizer: "Organizer",
            teammanager: "Team Manager",
            player: "Player",
            admin: "Admin"
        }

        const selectedRole = roleMap[role.toLowerCase()]


        if (!selectedRole || user.role !== selectedRole) {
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
            role: user.role,
            token: token
        })

    } catch (error) {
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
            message: "Users fetched successfully",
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


module.exports = {
    registerUser,
    loginUser,
    getAllUsers
}
