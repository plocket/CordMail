/**
 * Event handlers for CordMail bot
 */

import { Client } from 'discord.js';
import fs from 'fs';
import { Logger } from './logger';

export class EventHandlers {
  private client: Client;
  private logger: Logger;

  constructor(client: Client, logFile: string = 'logs/bot.log') {
    this.client = client;
    this.logger = new Logger(logFile);
  }

  setupEventHandlers() {
    // Handle message creation
    this.client.on('messageCreate', async (message) => {
      await this.handleMessageCreate(message);
    });

    // Handle message update
    this.client.on('messageUpdate', async (oldMessage, newMessage) => {
      await this.handleMessageUpdate(oldMessage, newMessage);
    });

    // Handle message deletion
    this.client.on('messageDelete', async (message) => {
      await this.handleMessageDelete(message);
    });

    // Handle client ready event
    this.client.on('ready', () => {
      this.logger.info(`Logged in as ${this.client.user?.tag}!`);
    });

    // Handle errors
    this.client.on('error', (error) => {
      this.logger.error('Discord client error:', error);
    });

    // Handle disconnect
    this.client.on('disconnect', () => {
      this.logger.warn('Discord client disconnected');
    });

    // Handle connection close
    this.client.on('close', (event) => {
      this.logger.warn('Discord client connection closed:', event);
    });
  }

  // Handle message creation with logging and error handling
  async handleMessageCreate(message: any) {
    try {
      // Skip bot messages
      if (message.author?.bot) {
        return;
      }

      this.logger.info(`Message created in ${message.channel?.name || 'Unknown Channel'} by ${message.author?.tag}: "${message.content}"`);
      
      // Process the message (this would be where we implement the email thread logic)
      await this.processMessage(message);
    } catch (error) {
      this.logger.error('Error handling message creation:', error);
      // Handle the error appropriately - perhaps notify admin or retry logic
    }
  }

  // Handle message updates with logging and error handling
  async handleMessageUpdate(oldMessage: any, newMessage: any) {
    try {
      // Skip bot messages
      if (newMessage.author?.bot) {
        return;
      }

      this.logger.info(`Message updated in ${newMessage.channel?.name || 'Unknown Channel'} by ${newMessage.author?.tag}`);
      
      // Process the updated message (this would be where we implement the email thread logic)
      await this.processUpdatedMessage(oldMessage, newMessage);
    } catch (error) {
      this.logger.error('Error handling message update:', error);
    }
  }

  // Handle message deletions with logging and error handling
  async handleMessageDelete(message: any) {
    try {
      // Skip bot messages
      if (message.author?.bot) {
        return;
      }

      this.logger.info(`Message deleted in ${message.channel?.name || 'Unknown Channel'} by ${message.author?.tag}`);
      
      // Process the deleted message (this would be where we implement the email thread logic)
      await this.processDeletedMessage(message);
    } catch (error) {
      this.logger.error('Error handling message deletion:', error);
    }
  }

  // Method to process new messages (placeholder for actual logic)
  async processMessage(message: any) {
    // This is where the actual CordMail logic would go
    // For now, just log that we received a message to process
    this.logger.debug(`Processing new message from ${message.author?.tag}`);
  }

  // Method to process updated messages (placeholder for actual logic)
  async processUpdatedMessage(oldMessage: any, newMessage: any) {
    // This is where the actual CordMail logic would go for updates
    this.logger.debug(`Processing updated message from ${newMessage.author?.tag}`);
  }

  // Method to process deleted messages (placeholder for actual logic)
  async processDeletedMessage(message: any) {
    // This is where the actual CordMail logic would go for deletions
    this.logger.debug(`Processing deleted message from ${message.author?.tag}`);
  }

  // Method to log messages
  log(level: string, ...message: any[]) {
    this.logger.log(level, ...message);
  }
}