/**
 * Chain-of-thought (CoT) prompting is a technique where you ask the model to reason step by step before giving the final answer.
 * Working through the logic out loud helps the model handle nuance and multi-part decisions.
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

                Classify the sentiment of each customer message as Positive, Negative, or Mixed.
                            
                First, think step by step:
                1. List what the customer is happy about.
                2. List what the customer is unhappy about.
                3. Decide which outweighs the other, or whether both matter. Then give the final answer on a new line starting with "Sentiment:".
                Use the examples below to help you classify the sentiment:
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

main();