const userModel = require("../models/user.models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/blacklist.model");

/**
 * @route POST /api/auth/register
 * @name signupController
 * @access Public
 * @description register a new user, excpectes username, email, passwords in the request
 * @returns [id, email, username]
 */
const signupHandler = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Enter correct username or password"
        });
    }

    const findUser = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (findUser) {
        return res.status(400).json({
            success: false,
            message: "Email or password already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

    const token = jwt.sign(
        { id: createdUser._id, username: createdUser.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token);

    return res.status(201).json({
        id: createdUser._id,
        email: createdUser.email,
        username: createdUser.username,
    });

}

/**
 * @route POST /api/auth/login
 * @name loginHandler
 * @access Public
 * @description expects username or email and a valid password
 * @returns [status message, id, username, email]
 */
const loginHandler = async (req, res) => {
    const { email, password } = req.body;

    const findUser = await userModel.findOne({ email });

    if (!findUser) {
        return res.status(400).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, findUser.password);


    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: "Username or password invalid"
        });
    }

    const token = jwt.sign(
        { id: findUser._id, username: findUser._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token);

    return res.status(200).json({
        success: true,
        message: "User successfully loggdin",
        user: {
            id: findUser._id,
            username: findUser.username,
            email: findUser.email,
        }
    });

}

/**
 * @route GET /api/auth/logout
 * @name logoutHandler
 * @access Public
 * @description 
 * @returns 
 */
const logoutHandler = async (req, res) => {
    const token = req.cookies.token;

    if (token) {
        await tokenBlacklistModel.create({ token });
    }

    res.clearCookie("token");

    return res.status(200).json({
        message: "User loggedout successfully",
    });
}

module.exports = {
    signupHandler,
    loginHandler,
    logoutHandler,
}