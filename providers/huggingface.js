// providers/huggingface.js

const BaseProvider = require('./base');

class HuggingFaceProvider extends BaseProvider {
  constructor(apiKey) {
    super(apiKey);
    this.defaultModel = "meta-llama/Meta-Llama-3-8B-Instruct";
  }

  async chat(messages, options = {}) {
    try {
      // Convert messages to prompt format
      const prompt = this.messagesToPrompt(messages);
      
      const response = await fetch(
        `https://api-inference.huggingface.co/models/${options.model || this.defaultModel}`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: prompt,
            parameters: {
              max_new_tokens: options.maxTokens || 1024,
              temperature: options.temperature || 0.7,
            }
          })
        }
      );

      const data = await response.json();
      
      return {
        content: data[0].generated_text.replace(prompt, "").trim(),
        role: "assistant",
        usage: null
      };
    } catch (error) {
      throw new Error(`Hugging Face API Error: ${error.message}`);
    }
  }

  messagesToPrompt(messages) {
    return messages.map(m => {
      if (m.role === "system") return `System: ${m.content}\n`;
      if (m.role === "user") return `User: ${m.content}\n`;
      return `Assistant: ${m.content}\n`;
    }).join("");
  }
}

module.exports = HuggingFaceProvider;