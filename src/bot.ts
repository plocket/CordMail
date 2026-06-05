/**
 * Discord bot initialization and core functionality
 */

import { Client, GatewayIntentBits, Collection } from 'discord.js';
import dotenv from 'dotenv';
import { EventHandlers } from './eventHandlers';
import { Logger } from './logger';
import { EmailHandler } from './emailHandler';
import { CredentialManager } from './credentialManager';

// Load environment variables
dotenv.config();

class CordMailBot {
  client: Client | null;
  commands: Collection<string, unknown>;
  eventHandlers: EventHandlers | null;
  logger: Logger;
  emailHandler: EmailHandler | null;
  credentialManager: CredentialManager;

  constructor() {
    this.client = null;
    this.commands = new Collection();
    this.eventHandlers = null;
    this.logger = null;
    this.emailHandler = null;
    this.credentialManager = new CredentialManager(new Logger('logs/bot.log'));
  }

  async initialize() {
    try {
      const config = this.credentialManager.getConfig();
      
      // Validate the token format (basic check)
      if (!config.discordToken || config.discordToken === '') {
        this.logger.error('No Discord token provided in .env file. Please set DISCORD_TOKEN with a valid bot token.');
        return false;
      }
      
      const tokenParts = config.discordToken.split('.');
      if (tokenParts.length !== 3) {
        this.logger.error('Invalid Discord token format. The token should have three parts separated by dots.');
        this.logger.error('Current token length (check requirements):', config.discordToken.length);
        return false;
      }
      
      // Create Discord client with required intents
      this.client = new Client({
        intents: [
          GatewayIntentBits.GuildMessages,
          GatewayIntentBits.MessageContent,
          GatewayIntentBits.Guilds
        ],
      });

      this.client.on('debug', console.debug);
      this.client.on('warn', console.warn);
      this.client.on('error', console.error);

      // Set up event handlers
      this.eventHandlers = new EventHandlers(this.client, config.logFile);
      this.eventHandlers.setupEventHandlers();

      // Initialize email handler
      this.emailHandler = new EmailHandler(config.logFile, {
        host: config.smtpHost,
        port: config.smtpPort,
        secure: config.smtpSecure,
        auth: {
          user: config.smtpUser,
          pass: config.smtpPass
        }
      });
      
      const emailInitResult = await this.emailHandler.initialize();
      if (!emailInitResult) {
        this.logger.error('Failed to initialize email handler');
        return false;
      }

      // Connect to Discord
      await this.client.login(config.discordToken);
      
      return true;
    } catch (error) {
      // Enhanced error reporting for Discord API errors
      if (error && typeof error === 'object' && error !== null && 'code' in error) {
        this.logger.error(`Discord API Error ${ error.code }:`, error);
        if (error.code === 403) {
          this.logger.error(`Some possible reasons for this error: The DISCORD_TOKEN in the .env file token is invalid or the token has been revoked, your network policy blocks access to discord.com or discordapp.com, or you haven't yet created a bot application at https://discord.com/developers/applications.`);
        }
      } else {
        this.logger.error('Failed to initialize Discord bot:', error, console.trace());
      }
      return false;
    }
  }

  // Method to get bot status
  getStatus() {
    if (!this.client) {
      this.logger.warn('Not initialized');
      return 'Not initialized';
    }
    // @ts-ignore
    if (this.client?.readyAt) {
      this.logger.info('Ready');
      return 'Ready';
    }
    this.logger.warn('Connecting');
    return 'Connecting';
  }
}

export default CordMailBot;