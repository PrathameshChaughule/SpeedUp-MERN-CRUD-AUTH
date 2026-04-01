const mongoose = require('mongoose')

const connection = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
        console.log("Mongodb Connected");
        console.log(mongoose.connection.readyState);
    } catch (error) {
        console.log(error);
    }
}

connection()

module.exports = connection