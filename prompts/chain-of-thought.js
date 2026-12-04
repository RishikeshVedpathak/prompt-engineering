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
                Classify the sentiment of each customer message as Positive, Negative, or Mixed.
                            
                First, think step by step:
                1. List what the customer is happy about.
                2. List what the customer is unhappy about.
                3. Decide which outweighs the other, or whether both matter. Then give the final answer on a new line starting with "Sentiment:".
                Use the examples below to help you classify the sentiment and use exact emojis in the steps and sentiment:

                Examples:

                1. Message: "Fast delivery and great packaging!"
                    😇 Happy about: The customer is happy with the fast delivery and the great packaging.
                    ☹️ Unhappy about: There is nothing mentioned that the customer is unhappy about.
                    ℹ️ Decision: The positive aspects clearly outweigh everything else, as no negative points were raised.

                    💬 Sentiment: Mixed

                2. Message: "The item stopped working after one day. Very disappointed."
                    😇 Happy about: None.
                    ☹️ Unhappy about: The item stopped working after only one day. They feel very disappointed.
                    ℹ️ Decision: The negative experience of the product breaking immediately completely outweighs any other factor, as there are no positive aspects mentioned.
                    
                    💬 Sentiment: Negative
                    
                3. Message: "The product is fine, but shipping took forever."
                    😇 Happy about: The product itself is fine/acceptable.
                    ☹️ Unhappy about: Shipping took a very long time ("forever").
                    ℹ️ Decision: The positive sentiment about the product is balanced by the negative experience with shipping, resulting in a combination of both feelings.

                    💬 Sentiment: Mixed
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