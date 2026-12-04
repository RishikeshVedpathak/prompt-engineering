/**
 * Few-shot prompting is a technique where you include one example (one-shot) or several examples (few-shot) of the task done right.
 * The model learns the pattern by imitation.
 *
 * In this example, we are using the few-shot prompting technique to classify the sentiment of a customer message.
 * We are providing the model with 3 examples of customer messages and their corresponding sentiments.
 * The model will use these examples to learn how to classify the sentiment of a customer message.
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
            Classify the sentiment of each customer message as Positive, Negative, or Mixed. Use the examples below to help you classify the sentiment:

            Examples:
            Message: "Fast delivery and great packaging!"
            Sentiment: Positive 

            Message: "The item stopped working after one day. Very disappointed."
            Sentiment: Negative

            Message: "The product is fine, but shipping took forever."
            Sentiment: Mixed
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