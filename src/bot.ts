/**
 * Discord bot initialization and core functionality
 */

import { Client, GatewayIntentBits, Collection } from 'discord.js';
import dotenv from 'dotenv';
import { EventHandlers } from './eventHandlers';

// Load environment variables
dotenv.config();

class CordMailBot {
  client: Client | null;
  commands: Collection<string, unknown>;
  config: any;
  eventHandlers: EventHandlers | null;

  constructor() {
    this.client = null;
    this.commands = new Collection();
    this.config = this.loadConfig();
    this.eventHandlers = null;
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
      }
    };
  }

  async initialize() {
    try {
      // Create Discord client with required intents
      this.client = new Client({
        intents: this.config.intents,
      });

      // Set up event handlers
      this.eventHandlers = new EventHandlers(this.client, this.config.logging.file);
      this.eventHandlers.setupEventHandlers();

      // Connect to Discord
      await this.client.login(this.config.token);
      
      console.log('INFO', 'Discord bot initialized successfully');
      return true;
    } catch (error) {
      console.error('ERROR', 'Failed to initialize Discord bot:', error);
      return false;
    }
  }

  // Method to get bot status
  getStatus() {
    if (!this.client) return 'Not initialized';
    // @ts-ignore
    if (this.client?.readyAt) return 'Ready';
    return 'Connecting';
  }
}

export default CordMailBot;