const express = require("express");
const router = express.Router();
const { authUser } = require("../middleware/auth.middleware");
const { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportController } = require("../controller/interview.controller");
const upload = require("../middleware/file.middleware");
/**
 * @route POST /api/interview
 * @name interviewRoutes
 * @access Private
 * @description generate new interview reports on the basis of user self description, resume pdf and job description
 */
router.post("/", authUser, upload.single("resume"), generateInterviewReportController);

/**
 * @route POST /api/interview/:interviewId
 * @name interviewRoutes
 * @access Private
 * @description generate new interview reports on the basis of user self description, resume pdf and job description
 */
router.get("/report/:interviewId", authUser, getInterviewReportByIdController);


/**
 * @route POST /api/interview
 * @name interviewRoutes
 * @access Private
 * @description generate new interview reports on the basis of user self description, resume pdf and job description
 */
router.get("/all-interview", authUser, getAllInterviewReportController);



module.exports = router;