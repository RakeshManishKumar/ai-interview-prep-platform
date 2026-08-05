const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const interviewRouter = require('./routes/interview.routes');

// require all the routes here
const authRouter = require('./routes/auth.routes');
const app = express();


app.use(express.json());
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}));
app.use(cookieParser());

// using all the routes here 
app.use("/api/auth",authRouter);
app.use("/api/interview",interviewRouter);

module.exports = app; 