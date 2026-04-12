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
const interviewRouter = require("./routes/interview.routes");

/**
 * @route POST /api/auth
 * @name Authroutes
 * @access Public
 * @description 
 */
app.use("/api/auth", authRouter);

/**
 * @route POST /api/interview
 * @name interviewRoutes
 * @access Privet
 * @description 
 */
app.use("/app/interview", interviewRouter);



module.exports = app;