// test-groq.js
require('dotenv').config();
const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function test() {
  try {
    const response = await groq.chat.completions.create({
      messages: [{ role: "user", content: "Say 'Hello, Groq is working!'" }],
      model: "llama-3.1-8b-instant"
    });
    console.log("✅ Success:", response.choices[0].message.content);
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

test();