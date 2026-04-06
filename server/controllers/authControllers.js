const userSchema = require("../model/userSchema")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const userCreate = async (req, res) => {
    try {
        const { username, useremail, userpassword } = req.body

        if (!username || !useremail || !userpassword) {
            return res.status(400).json({
                success: false,
                message: "All fields required"
            })
        }

        const isUserExists = await userSchema.findOne({ $or: [{ username: username }, { useremail: useremail }] })
        if (isUserExists) {
            return res.status(200).json({
                success: true,
                message: "User Already Exits"
            })
        }


        const hashpassword = await bcrypt.hash(userpassword, 10)
        const result = new userSchema({ username, useremail, userpassword: hashpassword })
        await result.save()

        return res.status(201).json({
            success: true,
            message: "Data successfully added",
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


const login = async (req, res) => {
    try {
        console.log(req.body)
        const { useremail, userpassword } = req.body
        if (!useremail || !userpassword) return res.status(400).json({ success: false, message: "All Field Required" })

        const user = await userSchema.findOne({ useremail: useremail })
        if (!user) return res.status(404).json({ success: false, message: "User not exits" })

        const passwordMatch = await bcrypt.compare(userpassword, user.userpassword)
        if (!passwordMatch) return res.status(400).json({ success: false, message: "Invalid Password" })


        if (user && passwordMatch) {
            const token = jwt.sign({ id: user._id, useremail: user.useremail, username: user.username, role: user.role }, process.env.JWT_SECRET, {
                expiresIn: process.env.JWT_EXPIRES_IN
            })
            return res.status(200).json({
                success: true,
                message: "Login Successfully",
                token: token
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error
        })
    }
}


const profile = async (req, res) => {
    try {
        const id = req.user.id
        const user = await userSchema.findById(id)

        if(!user){
            return res.status(401).json({
                success: false,
                message: "User Not Found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User Exists",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error
        })
    }
}


module.exports = {userCreate, login, profile}