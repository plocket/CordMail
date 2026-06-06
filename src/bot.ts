/**
 * Discord bot initialization and core functionality
 */

import { Logger, LoggerInterface } from './logger';
import { CredentialInterface } from './credentialManager';
import { Client, GatewayIntentBits, Collection } from 'discord.js';
import { EventHandlers } from './eventHandlers';
import { EmailHandler } from './emailHandler';

class CordMailBot {
  logger: LoggerInterface;
  client: Client | null;
  commands: Collection<string, unknown>;
  eventHandlers: EventHandlers | null;
  emailHandler: EmailHandler | null;
  credentials: CredentialInterface;

  constructor(logger: Logger, credentials: CredentialInterface) {
    this.logger = logger;
    this.credentials = credentials;
    this.client = null;
    this.commands = new Collection();
    this.eventHandlers = null;
    this.emailHandler = null;
  }

  async initialize() {
    try {
      const config = this.credentials;
      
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
      this.eventHandlers = new EventHandlers(this.logger, this.client);
      this.eventHandlers.setupEventHandlers();

      // Initialize email handler
      this.emailHandler = new EmailHandler(this.logger, this.credentials);
      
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