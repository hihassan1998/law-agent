// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function askAI(messages) {
//   const response =
//     await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages,
//     });

//   return response.choices[0].message.content;
// }

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function askAI(messages) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a Swedish legal intake assistant. Give general legal information only. Never claim to be a lawyer. Always suggest contacting a real lawyer for decisions.",
      },
      ...messages,
    ],
  });

  return response.choices[0].message.content;
}