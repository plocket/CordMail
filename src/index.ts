/**
 * CordMail - Bridge between Discord and email threads
 */

import { Config } from './Config';
import { Logger } from './logger';
import { CredentialManager } from './credentialManager';
import CordMailBot from './bot';

async function main() {

  const config = new Config();
  const logger = new Logger(config.logFile);
  const credentialManager = new CredentialManager(logger, config.environment);
  const credentials = credentialManager.getCredentials();
  const bot = new CordMailBot(logger, credentials);
  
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
main().catch(function (error: Error) {
  console.error(error);
  process.exit(1);
});