/**
 * Zero-shot prompting is a technique where you ask the model to do a task with no examples, just a plain instruction.
 * The model relies entirely on what it already knows.
 * 
 */
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

// Automatically picks up GEMINI_API_KEY from process.env
const ai = new GoogleGenAI();

async function main() {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    config: {
      systemInstruction: `Classify the sentiment of this customer message.`,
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