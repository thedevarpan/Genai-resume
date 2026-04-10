const express = require("express");
const router = express.Router();
const { signupHandler, loginHandler, logoutHandler } = require("../controller/auth.controller");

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
router.post("/logout", logoutHandler);



module.exports = router;