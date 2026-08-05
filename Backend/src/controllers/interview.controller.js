const pdfParse = require('pdf-parse');
const generateInterviewReport = require('../services/ai.service');
const InterviewReportModel = require('../models/interviewReport.model');

async function generateInterviewReportController(req,res){
    try {
       const {jobDescription,selfDescription} = req.body;

       // Check if file was uploaded
       if (!req.file) {
           return res.status(400).json({
               success: false,
               message: 'No resume file uploaded'
           });
       }

       const resumeContent = await pdfParse(req.file.buffer);

    const interviewReportByAI = await generateInterviewReport(
        {   
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
        }
    );
    const interviewReport  = await InterviewReportModel.create({
        user: req.user.id,
        resume:resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    });

    res.status(201).json({
        success: true,
        message: 'Interview report generated successfully',
        interviewReport
    });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}

async function getInterviewByIdController(req,res){
    try {
        const {interviewId} = req.params;
        const interviewReport = await InterviewReportModel.findById(interviewId);
        res.status(200).json({
            success: true,
            message: 'Interview report fetched successfully',
            interviewReport
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}

async function getAllInterviewReportsController(req,res){
    try {
        console.log("Fetching reports for user:", req.user);
        console.log("User ID:", req.user.id);
        
        const interviewReports = (await InterviewReportModel.find({user: req.user.id})).sort({createdAt: -1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");
        
        console.log("Found reports:", interviewReports.length);
        
        res.status(200).json({
            success: true,
            message: 'Interview reports fetched successfully',
            interviewReports
        });
    } catch (error) {
        console.error("Error in getAllInterviewReportsController:", error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}

async function generateResumePdfController(req, res) {
    try {
        const { interviewReportId } = req.params;
        
        const interviewReport = await InterviewReportModel.findById(interviewReportId);
        if (!interviewReport) {
            return res.status(404).json({
                success: false,
                message: 'Interview report not found'
            });
        }

        // Generate HTML content for PDF
        const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>Resume - ${interviewReport.title || 'Untitled'}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
                .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
                .section { margin-bottom: 30px; }
                .match-score { background: #4CAF50; color: white; padding: 10px; border-radius: 5px; text-align: center; }
                .skill-gaps { margin-top: 20px; }
                .skill-tag { display: inline-block; background: #ff9800; color: white; padding: 5px 10px; margin: 5px; border-radius: 3px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Resume Analysis Report</h1>
                <p>Generated on ${new Date().toLocaleDateString()}</p>
            </div>
            
            <div class="section">
                <div class="match-score">
                    <h2>Match Score: ${interviewReport.matchScore}%</h2>
                </div>
            </div>
            
            <div class="section">
                <h2>Job Description</h2>
                <p>${interviewReport.jobDescription}</p>
            </div>
            
            <div class="section skill-gaps">
                <h2>Skill Gaps</h2>
                ${interviewReport.skillGaps.map(gap => `<span class="skill-tag">${gap.skill} (${gap.severity})</span>`).join('')}
            </div>
            
            <div class="section">
                <h2>Preparation Plan</h2>
                ${interviewReport.preparationPlan.map(day => `
                    <div style="margin-bottom: 15px;">
                        <h3>Day ${day.day}: ${day.focus}</h3>
                        <ul>${day.tasks.map(task => `<li>${task}</li>`).join('')}</ul>
                    </div>
                `).join('')}
            </div>
        </body>
        </html>
        `;

        // For now, return HTML as response (PDF generation would require puppeteer)
        res.setHeader('Content-Type', 'text/html');
        res.send(htmlContent);
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
}

module.exports = {
    generateInterviewReportController,
    getInterviewByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
};