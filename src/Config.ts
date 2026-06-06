/**
 * Config for CordMail bot - handles shared environment variables
 * Supports different environments (development, production)
 */

import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export interface ConfigInterface {
  environment: string;
  logFile: string;
}

export class Config {
  public environment: 'development' | 'production' | 'test';
  public logFile: string;

  constructor() {
    this.environment = (process.env.NODE_ENV || 'development') as 'development' | 'production' | 'test';

    console.info(`Loading configuration for ${this.environment} environment`);


    // Development environment is the default
    this.logFile = process.env.LOG_FILE || 'logs/bot.log';
    switch (this.environment) {
      case 'production':
        this.logFile = process.env.LOG_FILE || 'logs/bot.log';
      case 'test':
        this.logFile = process.env.LOG_FILE || 'test.log';
    }
  }
}