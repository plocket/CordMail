/**
 * CordMail - Bridge between Discord and email threads
 */

const CordMailBot = require('./src/bot');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

async function main() {
  console.log('Starting CordMail bot...');
  
  const bot = new CordMailBot();
  const initialized = await bot.initialize();
  
  if (!initialized) {
    console.error('Failed to initialize bot. Exiting.');
    process.exit(1);
  }
  
  console.log('CordMail bot is running!');
}

// Handle unhandled promise rejections
process.on('unhandledRejection', error => {
  console.error('Unhandled Rejection:', error);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', error => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Start the bot
main().catch(console.error);