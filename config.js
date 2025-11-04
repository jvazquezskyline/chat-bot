// config.js

require('dotenv').config();

const PROVIDERS = {
  GROQ: 'groq',
  OPENROUTER: 'openrouter',
  HUGGINGFACE: 'huggingface'
};

const config = {
  provider: process.env.AI_PROVIDER || PROVIDERS.GROQ,
  apiKeys: {
    groq: process.env.GROQ_API_KEY,
    openrouter: process.env.OPENROUTER_API_KEY,
    huggingface: process.env.HUGGINGFACE_API_KEY
  }
};

module.exports = { config, PROVIDERS };