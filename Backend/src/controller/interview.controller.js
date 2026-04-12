const generateInterviewReport = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");
const { success } = require("zod");

const pdfParse = require("pdf-parse")

async function generateInterviewReportController(req, res) {
    // const resumeFile = req.file

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body


    const interViewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })


    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })
}


/**
 * @route POST /api/interview
 * @name interviewRoutes
 * @access Private
 * @description generate new interview reports on the basis of user self description, resume pdf and job description
 */

async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params;
    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        });
    }

    res.status(200).json({
        success: true,
        message: "Interview report fecth successfully",
        interviewReport
    })
}


/**
 * @route POST /api/interview
 * @name interviewRoutes
 * @access Private
 * @description generate new interview reports on the basis of user self description, resume pdf and job description
 */
async function getAllInterviewReportController(req, res) {
    const interviewReports = await interviewReportModel
        .find({ user: req.user._id })
        .sort({ createdAt: -1 })
        .select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");

        res.status(200).json({
            succss: true,
            message: "Interview report fetched successfully",
            interviewReports
        });

}


module.exports = { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportController };