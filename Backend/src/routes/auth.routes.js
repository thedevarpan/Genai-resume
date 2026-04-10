const express = require("express");
const router = express.Router();
const { signupHandler, loginHandler, logoutHandler, getmeHandler } = require("../controller/auth.controller");
const { authUser } = require("../middleware/auth.middleware");

/**
 * @route POST /api/auth/signup
 * @name Authroutes
 * @access Public
 * @description  signup user using username or email and password
 */
router.post("/signup", signupHandler)


/**
 * @route POST /api/auth/login
 * @name Authroutes
 * @access Public
 * @description login user with email and password
 */
router.post("/login", loginHandler);


/**
 * @route GET /api/auth/logout
 * @name Logoutroutes
 * @access Public
 * @description Clear the cookie from client side and blacklist the token
 */
router.get("/logout", logoutHandler);


/**
 * @route GET /api/auth/get-me
 * @name Getme
 * @access Public
 * @description get the current loggin user details
 */
router.get("/get-me", authUser, getmeHandler);



module.exports = router;