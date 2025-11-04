// providers/openrouter.js

const OpenAI = require('openai');
const BaseProvider = require('./base');

class OpenRouterProvider extends BaseProvider {
  constructor(apiKey) {
    super(apiKey);
    this.client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: this.apiKey,
    });
    this.defaultModel = "meta-llama/llama-3.1-8b-instruct:free";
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
      throw new Error(`OpenRouter API Error: ${error.message}`);
    }
  }
}

module.exports = OpenRouterProvider;