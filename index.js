// index.js with more commands
const Chatbot = require('./chatbot');
const { config, PROVIDERS } = require('./config');
const readline = require('readline');

const customRules = `
You are a helpful coding assistant.
Rules:
- Always provide code examples when relevant
- Be concise but thorough
- If you don't know something, say so
- Format code with proper syntax highlighting
`;

const bot = new Chatbot(
  config.provider,
  config.apiKeys[config.provider],
  customRules
);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '💬 You: '
});

function showHelp() {
  console.log(`
📚 Available Commands:
  exit     - Quit the chatbot
  clear    - Clear conversation history
  help     - Show this help message
  provider - Show current AI provider
  `);
}

console.log('🤖 AI Chatbot Started!');
console.log(`🔌 Provider: ${config.provider.toUpperCase()}`);
console.log('💡 Type "help" for commands\n');
rl.prompt();

rl.on('line', async (input) => {
  const userInput = input.trim();

  // Commands
  if (userInput.toLowerCase() === 'exit') {
    console.log('👋 Goodbye!');
    rl.close();
    process.exit(0);
  }

  if (userInput.toLowerCase() === 'clear') {
    bot.clearHistory();
    console.log('🗑️  History cleared!\n');
    rl.prompt();
    return;
  }

  if (userInput.toLowerCase() === 'help') {
    showHelp();
    rl.prompt();
    return;
  }

  if (userInput.toLowerCase() === 'provider') {
    console.log(`🔌 Current provider: ${config.provider.toUpperCase()}\n`);
    rl.prompt();
    return;
  }

  if (!userInput) {
    rl.prompt();
    return;
  }

  try {
    // Show typing indicator
    process.stdout.write('🤔 Thinking...\r');
    
    const response = await bot.chat(userInput);
    
    // Clear typing indicator
    process.stdout.write('\r\x1b[K');
    
    console.log(`🤖 Bot: ${response.content}\n`);
    
    // Show token usage if available
    if (response.usage) {
      console.log(`📊 Tokens used: ${response.usage.total_tokens}\n`);
    }
  } catch (error) {
    console.error('❌ Error:', error.message, '\n');
  }

  rl.prompt();
});

rl.on('close', () => {
  console.log('\n👋 Goodbye!');
  process.exit(0);
});