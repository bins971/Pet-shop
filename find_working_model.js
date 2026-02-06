
const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');
const envPath = path.join(__dirname, '.env.local');
try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/GEMINI_API_KEY=(.+)/);
    if (match) process.env.GEMINI_API_KEY = match[1].trim();
} catch (e) {
    console.error("Could not read .env.local");
}

const modelsToCheck = [
    "gemini-2.5-flash",
    "gemini-2.0-flash-exp",
    "gemini-flash-latest",
    "gemini-pro-latest",
    "gemini-2.0-flash-lite",
    "gemini-1.5-flash-latest", // speculative
    "gemini-1.5-pro-latest"
];

async function findWorkingModel() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    for (const modelName of modelsToCheck) {
        console.log(`Testing model: ${modelName}...`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hello, are you working?");
            const response = await result.response;
            const text = response.text();
            console.log(`[SUCCESS] Model ${modelName} works! Response: ${text.substring(0, 50)}...`);
            process.exit(0); // Found one
        } catch (e) {
            console.log(`[FAILED] Model ${modelName}: ${e.message.split('\n')[0]}`);
        }
    }
    console.log("No working model found.");
}

findWorkingModel();
