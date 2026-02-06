
const fs = require('fs');
const path = require('path');

async function listModels() {
    try {
        const envPath = path.join(__dirname, '.env.local');
        const envContent = fs.readFileSync(envPath, 'utf8');
        const match = envContent.match(/GEMINI_API_KEY=(.+)/);

        if (!match) {
            console.error('GEMINI_API_KEY not found in .env.local');
            return;
        }

        const apiKey = match[1].trim();
        console.log('Using API Key starts with:', apiKey.substring(0, 5));

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);

        if (!response.ok) {
            console.error('Failed to list models:', response.status, response.statusText);
            const text = await response.text();
            console.error('Response:', text);
            return;
        }

        const data = await response.json();
        console.log('Available Models:');
        const modelList = data.models.map(m => `- ${m.name} (${m.supportedGenerationMethods})`).join('\n');
        fs.writeFileSync('models_list.txt', modelList);
        console.log('Written to models_list.txt');
    } catch (e) {
        console.error(e);
        fs.writeFileSync('models_list.txt', String(e));
    }
}

listModels();
