const mongoose = require("mongoose");

const blackListTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, "token is required to be added in blacklist"]
    },
}, { timestamps: true })

module.exports = mongoose.model("Blacklisttoken", blackListTokenSchema);