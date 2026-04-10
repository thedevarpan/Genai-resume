const express = require("express");
const router = express.Router();
const { signupHandler, loginHandler } = require("../controller/auth.controller");

/**
 * @route POST /api/auth/signup
 * @name Authroutes
 * @access Public
 * @description 
 */
router.post("/signup", signupHandler)


/**
 * @route POST /api/auth/login
 * @name Authroutes
 * @access Public
 * @description 
 */
router.post("/login", loginHandler);



module.exports = router;