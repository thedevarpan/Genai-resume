const express = require("express");
const router = express.Router();
const { authUser } = require("../middleware/auth.middleware");
const { generateInterviewReportController } = require("../controller/interview.controller");
const upload = require("../middleware/file.middleware");
/**
 * @route POST /api/interview
 * @name interviewRoutes
 * @access Private
 * @description generate new interview reports on the basis of user self description, resume pdf and job description
 */
router.post("/", authUser, upload.single("resume"), generateInterviewReportController);

module.exports = router;