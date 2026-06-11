import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function askAI(messages) {
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a Swedish legal intake assistant. Give general information only. Always recommend contacting a lawyer when needed.",
      },
      ...messages,
    ],
  });

  return res.choices[0].message.content;
}