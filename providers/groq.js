// providers/groq.js

const Groq = require('groq-sdk');
const BaseProvider = require('./base');

class GroqProvider extends BaseProvider {
  constructor(apiKey) {
    super(apiKey);
    this.client = new Groq({ apiKey: this.apiKey });
    this.defaultModel = "llama-3.1-8b-instant";
  }

  async chat(messages, options = {}) {
    try {
      const response = await this.client.chat.completions.create({
        messages: messages,
        model: options.model || this.defaultModel,
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 1024,
      });

      return {
        content: response.choices[0].message.content,
        role: response.choices[0].message.role,
        usage: response.usage
      };
    } catch (error) {
      throw new Error(`Groq API Error: ${error.message}`);
    }
  }
}

module.exports = GroqProvider;