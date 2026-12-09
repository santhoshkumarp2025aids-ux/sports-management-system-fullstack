require("dotenv").config()

const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")

const authRoutes = require("./routes/authroutes")
const userRoutes = require("./routes/userroutes")

const errormiddleware = require("./middleware/errormiddleware")
const ratelimitmiddleware = require("./middleware/ratelimitmiddleware")

const app = express()

const allowedorigin = [
    "http://localhost:5173",
    "https://sports-management-system-fullstack.vercel.app"
]

const corsOption = {
    origin: function (origin, callback) {
        if (!origin) {
            return callback(null, true)
        }

        if (allowedorigin.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not Allowed By CORS"))
        }
    },

    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
}

app.use(cors(corsOption))
app.use(express.json())

connectDB()

app.use(ratelimitmiddleware)

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)

app.get("/", (req, res) => {
    res.send("Welcome to Sports Management System Backend")
})

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sports Management System API is working"
    })
})

app.use(errormiddleware)

module.exports = app