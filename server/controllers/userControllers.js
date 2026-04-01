const userSchema = require('../model/userSchema')
const bcrypt = require('bcryptjs')

const API = (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            message: "Server is up...."
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}



const fetchAllUsers = async (req, res) => {
    try {
        const result = await userSchema.find()
        return res.status(200).json({
            success: true,
            message: "Data fetch successfully",
            data: result
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}


const fetchOneUser = async (req, res) => {
    try {
        const id = req.params.id
        const result = await userSchema.findById(id)

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "User not exists"
            })
        }

        return res.status(200).json({
            success: true,
            message: "data fetch successfully",
            data: result
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const deleteUser = async (req, res) => {
    try {
        const id = req.params.id
        const result = await userSchema.findByIdAndDelete(id)

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "User not exits of id"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Successfully User Deleted",
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}


const updateUser = async (req, res) => {
    try {
        const id = req.params.id
        const { username, useremail, userpassword } = req.body

        if (!username || !useremail || !userpassword) {
            return res.status(400).json({
                success: false,
                message: "Fields are missing"
            })
        }

        const hashpassword = await bcrypt.hash(userpassword, 10)

        const result = await userSchema.findByIdAndUpdate(id, { username, useremail, userpassword: hashpassword })

        return res.status(200).json({
            success: true,
            message: "User data Updated"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}


module.exports = {API, fetchAllUsers, fetchOneUser, deleteUser, updateUser}