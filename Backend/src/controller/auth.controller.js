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

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000,
    });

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
        { id: findUser._id, username: findUser.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000,
    });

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
 * @description Cleqr the cookie from client side and add into the blacklist 
 * @returns [status, message ]
 */
const logoutHandler = async (req, res) => {
    try {
        const token = req.cookies.token;

        if (token) {
            await tokenBlacklistModel.create({ token });
        }

        res.clearCookie("token", {
            httpOnly: true,
            secure: true,
            sameSite: "none",
        });

        return res.status(200).json({
            success: true,
            message: "User loggedout successfully",
        });
    } catch (error) {
        console.log(`Error in logout ${error}`)
    }
}


/**
 * @route GET /api/auth/logout
 * @name getmeHandler
 * @access privet
 * @description get the current user details
 * @returns [id, username, email]
 */
const getmeHandler = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id)
        return res.status(200).json({
            success: true,
            message: "User details fetched successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    } catch (error) {
        console.log(`Error to fetch user details ${error}`);
    }
}




module.exports = {
    signupHandler,
    loginHandler,
    logoutHandler,
    getmeHandler,
}