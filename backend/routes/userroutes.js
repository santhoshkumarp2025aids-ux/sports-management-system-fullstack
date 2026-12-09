const express = require("express")
const router = express.Router()

const {
    getusers,
    getuserbyId,
    updateUserProfile,
    uploadProfilePhoto,
    getUserProfile
} = require("../controllers/usercontroller")

const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const upload = require("../middleware/uploadmiddleware")

router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("Admin"),
    getusers
)

router.get(
    "/getuserbyid/:id",
    authmiddleware,
    getuserbyId
)

router.patch(
    "/updateprofile",
    authmiddleware,
    updateUserProfile
)

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
)

router.get(
    "/get-profile",
    authmiddleware,
    getUserProfile
)

module.exports = router