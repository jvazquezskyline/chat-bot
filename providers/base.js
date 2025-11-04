// providers/base.js

class BaseProvider {
  constructor(apiKey) {
    if (this.constructor === BaseProvider) {
      throw new Error("Cannot instantiate abstract class");
    }
    this.apiKey = apiKey;
  }

  async chat(messages, options = {}) {
    throw new Error("Method 'chat()' must be implemented");
  }

  formatMessages(systemPrompt, userMessage, history = []) {
    const messages = [];
    
    if (systemPrompt) {
      messages.push({ role: "system", content: systemPrompt });
    }
    
    // Add conversation history
    messages.push(...history);
    
    // Add current user message
    messages.push({ role: "user", content: userMessage });
    
    return messages;
  }
}

module.exports = BaseProvider;