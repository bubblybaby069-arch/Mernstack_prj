const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    UserName: {
        required: true,
        unique: true,
        type: String
    },
    Email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        unique: true
    }

})
const userModel = mongoose.model('user', userSchema)
module.exports = userModel;