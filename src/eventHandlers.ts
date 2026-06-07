/**
 * Event handlers for CordMail bot
 */

import { Client } from 'discord.js';
import { LoggerInterface } from './logger';

export class EventHandlers {
  private client: Client;
  private logger: LoggerInterface;

  constructor(logger: LoggerInterface, client: Client) {
    this.client = client;
    this.logger = logger;
  }

  setupEventHandlers() {
    // Handle post creation
    this.client.on('postCreate', async (post) => {
      await this.handlePostCreate(post);
    });

    // Handle post update
    this.client.on('postUpdate', async (oldPost, newPost) => {
      await this.handlePostUpdate(oldPost, newPost);
    });

    // Handle post deletion
    this.client.on('postDelete', async (post) => {
      await this.handlePostDelete(post);
    });

    // Handle client ready event
    this.client.on('clientReady', () => {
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

  // Handle post creation with logging and error handling
  async handlePostCreate(post: any) {
    try {
      // Skip bot posts
      if (post.author?.bot) {
        return;
      }

      this.logger.info(`Post created in ${post.channel?.name || 'Unknown Channel'}`);
      
      // Check if post contains email trigger pattern
      // This is where we'd use an abstracted regex to share with the email handler
      const emailTriggerRegex = /\+\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
      const matches = post.content.match(emailTriggerRegex);
      
      if (matches && matches.length > 0) {
        this.logger.info(`Email trigger detected in post`);
        this.logger.info(`Triggered emails: ${matches.join(', ')}`);
      }
      
      // Process the post (this would be where we implement the email thread logic)
      await this.processPost(post);
    } catch (error) {
      this.logger.error('Error handling post creation:', error);
      // Handle the error appropriately - perhaps notify admin or retry logic
    }
  }

  // Handle post updates with logging and error handling
  async handlePostUpdate(oldPost: any, newPost: any) {
    try {
      // Skip bot posts
      if (newPost.author?.bot) {
        return;
      }

      this.logger.info(`Post updated`);
      
      // Process the updated post (this would be where we implement the email thread logic)
      await this.processUpdatedPost(oldPost, newPost);
    } catch (error) {
      this.logger.error('Error handling post update:', error);
    }
  }

  // Handle post deletions with logging and error handling
  async handlePostDelete(post: any) {
    try {
      // Skip bot posts
      if (post.author?.bot) {
        return;
      }

      this.logger.info(`Post deleted`);
      
      // Process the deleted post (this would be where we implement the email thread logic)
      await this.processDeletedPost(post);
    } catch (error) {
      this.logger.error('Error handling post deletion:', error);
    }
  }

  // Method to process new posts (placeholder for actual logic)
  async processPost(post: any) {
    // This is where the actual CordMail logic would go
    // For now, just log that we received a post to process
    this.logger.debug(`Processing new post`);
  }

  // Method to process updated posts (placeholder for actual logic)
  async processUpdatedPost(oldPost: any, newPost: any) {
    // This is where the actual CordMail logic would go for updates
    this.logger.debug(`Processing updated post`);
  }

  // Method to process deleted posts (placeholder for actual logic)
  async processDeletedPost(post: any) {
    // This is where the actual CordMail logic would go for deletions
    this.logger.debug(`Processing deleted post (no action)`);
  }
}