const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    "username": String,
    "useremail": {
        type: String,
        unique: true,
        require: true
    },
    "userpassword": String,
    "role": {
        type: String,
        enum: ["user", "admin", "manager"],
        default: "user"
    },
    "createdAt": {
        type: Date,
        default: Date.now()
    }
})

module.exports = mongoose.model("user", userSchema)