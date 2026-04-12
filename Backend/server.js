require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/database/database");
const invokeGeminiAi = require("./src/services/ai.service");
const { resume, selfDescription, jobDescription } = require("./src/services/temp");
const generateInterviewReport = require("./src/services/ai.service");


connectToDB();
// generateInterviewReport({ resume, selfDescription, jobDescription });



app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is runnig on ${process.env.PORT || 3000}`)
});