const User = require("../models/user")
const { GetObjectCommand } = require("@aws-sdk/client-s3")
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner")

const s3 = require("../config/s3")

const { PutObjectCommand } = require("@aws-sdk/client-s3")
const { randomUUID } = require("crypto")
const path = require("path")

const getusers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password")

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        })

    } catch (error) {
        next(error)
    }
}

const getuserbyId = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select("-password")

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        })

    } catch (error) {
        next(error)
    }
}

const updateUserProfile = async (req, res, next) => {
    try {
        const { name, email, age, sport } = req.body

        const update = {}

        if (name !== undefined) update.name = name
        if (email !== undefined) update.email = email
        if (age !== undefined) update.age = age
        if (sport !== undefined) update.sport = sport

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            })
        }

        const updateduser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password")

        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            data: updateduser
        })

    } catch (error) {
        next(error)
    }
}

const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password")

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "User profile fetched successfully",
            data: user
        })

    } catch (error) {
        next(error)
    }
}

const uploadProfilePhoto = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a profile photo"
            })
        }

        const extension = path.extname(req.file.originalname).toLowerCase()

        const fileKey = `user-profiles/${req.user.id}/${randomUUID()}${extension}`

        const uploadCommand = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileKey,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        })

        await s3.send(uploadCommand)

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                profilePhotoKey: fileKey
            },
            {
                new: true
            }
        ).select("-password")

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            profilePhotoKey: updatedUser.profilePhotoKey
        })

    } catch (error) {
        next(error)
    }
}

// GET PROFILE PHOTO
const getProfilePhoto = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id)

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        if (!user.profilePhotoKey) {
            return res.status(404).json({
                success: false,
                message: "Profile photo not found"
            })
        }

        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: user.profilePhotoKey
        })

        const imageUrl = await getSignedUrl(
            s3,
            command,
            {
                expiresIn: 3600
            }
        )

        res.status(200).json({
            success: true,
            message: "Profile photo retrieved successfully",
            imageUrl
        })

    } catch (error) {
        next(error)
    }
}

module.exports = {
    getusers,
    getuserbyId,
    updateUserProfile,
    uploadProfilePhoto,
    getUserProfile,
    getProfilePhoto
}
