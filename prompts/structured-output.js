/**
 * Structured output prompting is a technique where you require the model to return data in a strict, machine-readable layout such as JSON, CSV, or a Markdown table.
 * This is essential when another program or spreadsheet will process the result.
 */

import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

// Automatically picks up GEMINI_API_KEY from process.env
const ai = new GoogleGenAI();

async function main() {
    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        config: {
            systemInstruction: `
                You are a senior customer experience analyst at an e-commerce company. You care about spotting issues that could cause customers to leave.

                Context: We sell handmade ceramics. Fragile items often break in transit, and we recently switched courier partners.

                Analyze the customer message below. Return ONLY valid JSON matching this exact schema:
                {
                "positives": ["..."],
                "negatives": ["..."],
                "reasoning": "One brief sentence explaining the overall impact",
                "sentiment": "Positive | Negative | Mixed",
                "churn_risk": "Low | Medium | High"
                }

                Constraints: Keep "reasoning" under 60 words. Do not suggest compensation or refunds.
            `,
        },
        contents: [
            {
                role: 'user',
                parts: [{ text: 'My order arrived two days late and the box was damaged, but the support agent who helped me was wonderful.' }],
            }
        ],
    });

    console.log(response.text);
}

main().catch(console.error);