import Cohere from "cohere-ai";
import { performance } from "perf_hooks";
import { getResponseTime } from "../utils/timeLogger.js";

const cohere = new Cohere({
  apiKey: process.env.COHERE_API_KEY
});

export const generateEmailTemplate = async ({
  purpose,
  recipient_name,
  tone
}) => {
  const startTime = performance.now();

  const prompt = `
Write a short, customer-friendly email.

Purpose: ${purpose}
Recipient Name: ${recipient_name}
Tone: ${tone}

Constraints:
- Keep it under 120 words
- Polite and professional
- No markdown
`;

  const response = await cohere.generate({
    model: "command",
    prompt,
    maxTokens: 150,
    temperature: 0.6
  });

  const endTime = performance.now();

  return {
    email: response.generations[0].text.trim(),
    response_time_ms: getResponseTime(startTime, endTime)
  };
};