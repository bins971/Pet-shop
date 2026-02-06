
const fs = require('fs');

async function testRecommend() {
    try {
        const response = await fetch('http://localhost:3000/api/recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                petType: "Dog",
                age: "2",
                weight: "25",
                activityLevel: "Moderate",
                allergies: ""
            })
        });

        const data = await response.json();
        console.log('Status:', response.status);
        if (data.details) {
            fs.writeFileSync('error_output.txt', data.details);
            console.log('Error details written to error_output.txt');
        } else {
            console.log('Body:', JSON.stringify(data, null, 2));
        }
    } catch (e) {
        console.error('Request failed:', e);
        fs.writeFileSync('error_output.txt', String(e));
    }
}

testRecommend();
