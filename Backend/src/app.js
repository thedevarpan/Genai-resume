const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");



app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));


/* Require Routes */
const authRouter = require("./routes/auth.routes");

/**
 * @route POST /api/auth
 * @name Authroutes
 * @access Public
 * @description 
 */
app.use("/api/auth", authRouter);


module.exports = app;