const express = require("express");
const app = express();


app.use(express.json());


/* Require Routes */
const authRouter = require("../src/routes/auth.routes");

/**
 * @route POST /api/auth
 * @name Authroutes
 * @access Public
 * @description 
 */
app.use("/api/auth", authRouter);


module.exports = app;