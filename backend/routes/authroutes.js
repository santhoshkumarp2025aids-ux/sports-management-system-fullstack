const express = require("express")
const router = express.Router()

const { registerUser,
    getAllUsers,
    loginUser } = require("../controllers/authcontroller")

const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")

router.post("/register", registerUser)
router.post("/login",loginUser)

router.get(
    "/users",
    authmiddleware,
    authorizedrole("Admin"),
    getAllUsers
)

module.exports = router