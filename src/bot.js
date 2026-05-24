/**
 * Discord bot initialization and core functionality
 */

const { Client, GatewayIntentBits, Collection } = require('discord.js');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Load environment variables
dotenv.config();

class CordMailBot {
  constructor() {
    this.client = null;
    this.commands = new Collection();
    this.config = this.loadConfig();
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
      this.setupEventHandlers();

      // Connect to Discord
      await this.client.login(this.config.token);
      
      console.log('Discord bot initialized successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize Discord bot:', error);
      return false;
    }
  }

  setupEventHandlers() {
    // Handle client ready event
    this.client.on('ready', () => {
      console.log(`Logged in as ${this.client.user.tag}!`);
    });

    // Handle errors
    this.client.on('error', (error) => {
      console.error('Discord client error:', error);
    });

    // Handle disconnect
    this.client.on('disconnect', () => {
      console.log('Discord client disconnected');
    });
  }

  // Method to get bot status
  getStatus() {
    if (!this.client) return 'Not initialized';
    if (this.client.ready) return 'Ready';
    return 'Connecting';
  }
}

module.exports = CordMailBot;