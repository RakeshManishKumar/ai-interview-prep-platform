const express = require('express');
const interviewRouter = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const interviewController = require('../controllers/interview.controller');
const upload = require('../middlewares/file.middleware');


/**
 * @route POST/api/interview
@description generate new interview reports on the basis of user self description , resume, and job description
@access private
*/

interviewRouter.post("/",authMiddleware,upload.single("resume"),interviewController.generateInterviewReportController);

/**
 * @route GET /api/interview/report/:interviewId
 * @description Get interview details by ID
 * @access private
 */
interviewRouter.get("/report/:interviewId",authMiddleware,interviewController.getInterviewByIdController);


/**
 * @route GET/api/interview/
 * @description get all the interview reports of the logged user
 * @access private
 */

interviewRouter.get("/",authMiddleware,interviewController.getAllInterviewReportsController);

/**
 * @route POST /api/interview/resume/pdf/:interviewReportId
 * @description Generate resume PDF based on interview report
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId",authMiddleware,interviewController.generateResumePdfController);

module.exports = interviewRouter;