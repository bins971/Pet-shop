import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        let body;
        try {
            body = await req.json();
        } catch {
            return NextResponse.json(
                { error: "Invalid JSON body" },
                { status: 400 }
            );
        }
        const { petType, age, weight, activityLevel, allergies } = body;

        const apiKey = process.env.GEMINI_API_KEY;

        // Fallback Mock Response if no API Key
        if (!apiKey) {
            console.warn("No GEMINI_API_KEY found, using mock response.");
            // Simulate delay
            await new Promise((resolve) => setTimeout(resolve, 1500));

            const mockResponse = `
### 🐾 Mock Recommendation for your ${age}-year-old ${petType}

**Note:** *This is a demo response because no API key was configured. To get real AI advice, add \`GEMINI_API_KEY\` to your environment variables.*

Based on the details provided:
*   **Weight:** ${weight}kg
*   **Activity:** ${activityLevel}

**Recommended Diet:**
For a ${petType} with this profile, we recommend a balanced diet rich in proteins and moderate fats.
- **Morning:** 1 cup of dry kibble (check our Premium range).
- **Evening:** Mix of wet food and dry food.

**Health Tips:**
*   Ensure fresh water is always available.
*   Since activity is ${activityLevel}, monitor their weight closely.
      `;

            return NextResponse.json({ recommendation: mockResponse });
        }

        // Real AI Call
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `
      Act as an expert veterinarian and pet nutritionist.
      I have a pet with the following details:
      - Type: ${petType}
      - Age: ${age}
      - Weight: ${weight} kg
      - Activity Level: ${activityLevel}
      - Allergies/Notes: ${allergies || "None"}

      Please provide a highly structured, premium "Nutrition & Wellness Plan". Use the following format and sections:

      ## 🩺 Health Profile Analysis
      A brief professional summary of their profile (${petType}, ${age}, ${weight}kg).

      ## 🍽️ Daily Nutritional Needs
      - **Calories**: Approximate daily intake.
      - **Water**: Hydration goals.

      ## 🥩 Recommended Diet
      - **Key Ingredients**: What to look for (e.g., real chicken, omega-3s).
      - **Diet Type**: Best options (dry, wet, raw, or mix).

      ## 🚫 Ingredients to Avoid
      Specific foods or additives that are toxic or unhealthy for this specific pet.

      ## 📅 Sample Daily Schedule
      - **Morning**: Meal/Portion
      - **Afternoon**: Snack/Activity
      - **Evening**: Meal/Portion

      ## 💡 Expert Pro Tip
      One specific piece of advice for this ${petType}'s longevity and happiness.

      Format using Markdown. Use bold for key terms. Be encouraging but scientific.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ recommendation: text });

    } catch (error) {
        console.error("AI Recommendation Error:", error);
        return NextResponse.json(
            { error: "Failed to generate recommendation." },
            { status: 500 }
        );
    }
}
