require("dotenv").config()
const authRoutes = require("./routes/authroutes")

const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")

const app = express()

app.use(cors())
app.use(express.json())

connectDB()
app.use("/api", authRoutes)

app.get("/", (req, res) => {
    res.send("Welcome to Sports Management System Backend")
})


app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sports Management System API is working"
    })
})

app.listen(5000, () => {
    console.log("Server running on port 5000")
})