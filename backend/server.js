const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Sports Management System Backend")
})

// API route
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sports Management System API is working"
    })
})

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000")
})