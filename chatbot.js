// chatbot.js

const GroqProvider = require('./providers/groq');
const OpenRouterProvider = require('./providers/openrouter');
const HuggingFaceProvider = require('./providers/huggingface');

class Chatbot {
  constructor(provider, apiKey, systemPrompt = "") {
    this.provider = this.initializeProvider(provider, apiKey);
    this.systemPrompt = systemPrompt;
    this.conversationHistory = [];
  }

  initializeProvider(providerName, apiKey) {
    switch (providerName.toLowerCase()) {
      case 'groq':
        return new GroqProvider(apiKey);
      case 'openrouter':
        return new OpenRouterProvider(apiKey);
      case 'huggingface':
        return new HuggingFaceProvider(apiKey);
      default:
        throw new Error(`Unknown provider: ${providerName}`);
    }
  }

  async chat(userMessage, options = {}) {
    const messages = this.provider.formatMessages(
      this.systemPrompt,
      userMessage,
      this.conversationHistory
    );

    const response = await this.provider.chat(messages, options);

    // Save to history if needed
    if (options.saveHistory !== false) {
      this.conversationHistory.push(
        { role: "user", content: userMessage },
        { role: "assistant", content: response.content }
      );
    }

    return response;
  }

  clearHistory() {
    this.conversationHistory = [];
  }

  setSystemPrompt(prompt) {
    this.systemPrompt = prompt;
    this.clearHistory(); // Clear history when changing system prompt
  }
}

module.exports = Chatbot;