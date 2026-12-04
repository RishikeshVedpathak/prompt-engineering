/**
 * Prompt Chaining is a technique where instead of cramming every job into one giant prompt, 
 * you break the workflow into smaller, focused prompts where the output of one becomes the input of the next.
 */

import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

// Automatically picks up GEMINI_API_KEY from process.env
const ai = new GoogleGenAI();
const MODEL = 'gemini-3.5-flash-lite';

// Small helper so every step in the chain is one simple call
async function runStep({ systemInstruction, userText, json = false }) {
    const response = await ai.models.generateContent({
        model: MODEL,
        config: {
            systemInstruction,
            ...(json && { responseMimeType: 'application/json' }),
        },
        contents: [{ role: 'user', parts: [{ text: userText }] }],
    });
    return response.text.trim();
}

// ---------- Prompt 1: Analyze (same structured-output prompt as before) ----------
async function analyzeMessage(customerMessage) {
    const text = await runStep({
        json: true,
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
        userText: customerMessage,
    });

    // Strip accidental ```json fences before parsing
    return JSON.parse(text.replace(/```json|```/g, '').trim());
}

// ---------- Prompt 2: Decide the next action (uses the output of Prompt 1) ----------
async function decideAction(analysis) {
    return runStep({
        systemInstruction: `
            You are a customer support team lead at a handmade ceramics store.
            You will receive an analysis of a customer message as JSON.
            Recommend exactly ONE next action for the support team, in one sentence.
            Constraints: Do not suggest compensation or refunds.
        `,
        userText: `Here is the analysis:\n${JSON.stringify(analysis, null, 2)}`,
    });
}

// ---------- Prompt 3: Write the reply (uses the output of Prompt 2) ----------
async function writeReply(customerMessage, action) {
    return runStep({
        systemInstruction: `
            You are a friendly customer support agent at a handmade ceramics store.
            Write a warm reply to the customer in exactly 3 sentences:
            1. Thank them for their kind words about our support agent.
            2. Apologize for the late delivery and the damaged box.
            3. Mention the action we are taking.
            Constraints: Do not offer compensation or refunds.
        `,
        userText: `Customer message:\n"${customerMessage}"\n\nAction we are taking:\n${action}`,
    });
}

// ---------- Run the chain ----------
async function main() {
    const customerMessage =
        'My order arrived two days late and the box was damaged, but the support agent who helped me was wonderful.';

    console.log('Step 1: Analyzing message...');
    const analysis = await analyzeMessage(customerMessage);
    console.log(analysis, '\n');

    console.log('Step 2: Deciding next action...');
    const action = await decideAction(analysis);
    console.log(action, '\n');

    console.log('Step 3: Writing reply...');
    const reply = await writeReply(customerMessage, action);
    console.log(reply);
}

main().catch(console.error);