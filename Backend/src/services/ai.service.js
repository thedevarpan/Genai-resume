const { GoogleGenAI } = require("@google/genai");
const { z, json } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");



const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});


async function invokeGeminiAi() {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Hello gemini! Explain what is interview"
    });
    console.log(response.text);
}


const interviewReportSchema = z.object({

    technicalQuestions: z.array(z.object({
        question: z.string().describe("This technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),

    behavioralQuestions: z.array(z.object({
        question: z.string().describe("This behavioral question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),

    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of this skill gap"),
    })).describe("List of skill gaps in the candidate's profile along with their severity"),

    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan"),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan"),
    })).describe("A day-wise preparation plan for the candidate to follow in order to improve and prepare for the interview")

})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const prompt = `Generate an interview report for a candidate with following details: 
    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}
    `
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(interviewReportSchema),
        }
    });

    return JSON.parse(response.text)
}

module.exports = generateInterviewReport