/**
 * CordMail - Bridge between Discord and email threads
 */

import CordMailBot from './bot';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function main() {
  const bot = new CordMailBot();
  
  // Initialize and use the logger
  bot.logger.info('Starting CordMail bot...');
  const initialized = await bot.initialize();
  
  if (!initialized) {
    bot.logger.error('Failed to initialize bot. Exiting.');
    process.exit(1);
  }
  
  bot.logger.info('CordMail bot is running!');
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