const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "Username is already taken"],
        required: true,
    },

    email: {
        type: String,
        unique: true
    },

    password: {
        type: String,
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);


