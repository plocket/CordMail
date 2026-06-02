/**
 * Discord bot initialization and core functionality
 */

import { Client, GatewayIntentBits, Collection } from 'discord.js';
import dotenv from 'dotenv';
import { EventHandlers } from './eventHandlers';
import { Logger } from './logger';
import { EmailHandler } from './emailHandler';

// Load environment variables
dotenv.config();

class CordMailBot {
  client: Client | null;
  commands: Collection<string, unknown>;
  config: any;
  eventHandlers: EventHandlers | null;
  logger: Logger;
  emailHandler: EmailHandler | null;

  constructor() {
    this.client = null;
    this.commands = new Collection();
    this.config = this.loadConfig();
    this.eventHandlers = null;
    this.logger = new Logger(this.config.logging.file);
    this.emailHandler = null;
  }

  loadConfig() {
    // Load configuration from environment variables or defaults
    return {
      token: process.env.DISCORD_TOKEN || '',
      intents: [
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.Guilds
      ],
      logging: {
        level: process.env.LOG_LEVEL || 'info',
        file: process.env.LOG_FILE || 'logs/bot.log'
      },
      email: {
        smtp: {
          host: process.env.SMTP_HOST || 'localhost',
          port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER || '',
            pass: process.env.SMTP_PASS || ''
          }
        },
        sender: process.env.EMAIL_SENDER || ''
      }
    };
  }

  async initialize() {
    try {
      // TODO: Refactor token validation to be with the token creation
      // Check if token is provided
      if (!this.config.token || this.config.token === '') {
        this.logger.error('No Discord token prdovided in .env file. Please set DISCORD_TOKEN with a valid bot token.');
        return false;
      }
      
      // Validate the token format (basic check)
      const tokenParts = this.config.token.split('.');
      if (tokenParts.length !== 3) {
        this.logger.error('Invalid Discord token format. The token should have three parts separated by dots.');
        this.logger.error('Current token length (check requirements):', this.config.token.length);
        return false;
      }
      
      // Create Discord client with required intents
      this.client = new Client({
        intents: this.config.intents,
      });

      // TODO: Use our logger (Can't use our logger. `this.log` is undefined. Some kind of sanitization?)
      this.client.on('debug', console.debug);
      this.client.on('warn', console.warn);
      this.client.on('error', console.error);

      // Set up event handlers
      this.eventHandlers = new EventHandlers(this.client, this.config.logging.file);
      this.eventHandlers.setupEventHandlers();

      // Initialize email handler
      this.emailHandler = new EmailHandler(this.config.logging.file, this.config.email.smtp);
      const emailInitResult = await this.emailHandler.initialize();
      if (!emailInitResult) {
        this.logger.error('Failed to initialize email handler');
        return false;
      }

      // Connect to Discord
      await this.client.login(this.config.token);
      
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