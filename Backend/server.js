require('dotenv').config();
const app = require('./src/app');
const connectToDB = require('./src/config/database');
// const generateInterviewReport = require('./src/services/ai.service');
// const {resume, selfDescription, jobDescription} = require('./src/services/interview.input');

// calling the function 
connectToDB();
// generateReport();


app.listen(3000,()=>
{
    console.log("server is running on port 3000: ");
})

 