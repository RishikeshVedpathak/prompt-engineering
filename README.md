# prompt-engineering

Small Node.js examples of common prompting techniques, all aimed at the same task: classify the sentiment of one customer message with the Gemini API (`@google/genai`).

Each file in `prompts/` is a standalone script. Later files reuse the same message and stack techniques on top of earlier ones, so you can compare how the instruction changes the answer.

**Blog:** [Prompt Engineering Explained: From "Just Ask AI" to Mastering the Art of Prompts 🚀](https://rishikesh-vedpathak.hashnode.dev/prompt-engineering-explained-from-just-ask-ai-to-mastering-the-art-of-prompts#6-output-formatting-structured-output)

## Techniques

| Script | Technique | What it changes |
| --- | --- | --- |
| `prompts/zero-shot.js` | Zero-shot | A plain instruction, no examples. The model uses only what it already knows. |
| `prompts/few-shot.js` | Few-shot | Three labeled examples (Positive, Negative, Mixed) so the model copies the pattern. |
| `prompts/chain-of-thought.js` | Chain-of-thought | Asks the model to list happy and unhappy points before a `Sentiment:` line. |
| `prompts/persona.js` | Persona | Assigns a senior customer-experience analyst role, then uses the same reasoning steps. |
| `prompts/context-and-constraints.js` | Context and constraints | Adds store background (handmade ceramics, new courier) and hard limits (under 60 words, no refunds). |
| `prompts/structured-output.js` | Structured output | Requires JSON: positives, negatives, reasoning, sentiment, and churn risk. |
| `prompts/prompt-chaining.js` | Prompt chaining | Three calls: analyze to JSON, pick one next action, then write a 3-sentence reply. Each step consumes the previous output. |

Every script sends this message:

> My order arrived two days late and the box was damaged, but the support agent who helped me was wonderful.

## Requirements

- Node.js with ESM (`"type": "module"`)
- [pnpm](https://pnpm.io)
- A Gemini API key

## Setup

```bash
pnpm install
```

Create a `.env` file in the repo root (it is gitignored):

```bash
GEMINI_API_KEY=your_key_here
```

`GoogleGenAI` reads `GEMINI_API_KEY` from the environment. Scripts load it with `dotenv/config`.

## Run

```bash
node prompts/zero-shot.js
node prompts/few-shot.js
node prompts/chain-of-thought.js
node prompts/persona.js
node prompts/context-and-constraints.js
node prompts/structured-output.js
node prompts/prompt-chaining.js
```

Output is printed to the terminal. The model is `gemini-3.5-flash-lite`.

## Layout

```
prompts/          one runnable example per technique
package.json      ESM package; dependencies are @google/genai and dotenv
```

## License

ISC
