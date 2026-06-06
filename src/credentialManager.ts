/**
 * Credential manager for CordMail bot - handles secure credential storage
 * Supports different environments (development, production) with appropriate
 * security measures
 */

import { LoggerInterface } from './logger';

export interface CredentialInterface {
  discordToken: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPass: string;
  emailSender: string;
}

export class CredentialManager {
  private logger: LoggerInterface;
  private environment: string;
  private requiredEnvVars: string[] = [
    'DISCORD_TOKEN',
    'SMTP_HOST',
    'SMTP_USER',
    'SMTP_PASS',
    'EMAIL_SENDER'
  ];

  constructor(logger: LoggerInterface, environment: string) {
    this.logger = logger;
    this.environment = environment;
  }

  /**
   * Get configuration based on environment
   */
  getCredentials(): CredentialInterface {
    this.logger.info(`Loading configuration for ${this.environment} environment`);
    
    switch (this.environment) {
      case 'production':
        return this.loadProductionConfig();
      case 'test':
        return this.loadTestConfig();
      default:
        return this.loadDevelopmentConfig();
    }
  }

  /**
   * Load development configuration (from .env files)
   */
  private loadDevelopmentConfig(): CredentialInterface {
    this.logger.debug('Loading development configuration');
    
    // For local development, we can use environment variables from .env files
    // For convenience, validate that required development credentials are present
    const missingVars = this.getMissingEnvVars();
    if (missingVars.length > 0) {
      this.logger.error(`Credentials - missing required development environment variable: ${missingVars.join(', ')}`);
      throw new Error(`Missing required development credentials: ${missingVars.join(', ')}`);
    }
    
    return {
      discordToken: process.env.DISCORD_TOKEN || '',
      smtpHost: process.env.SMTP_HOST || 'localhost',
      smtpPort: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
      smtpSecure: process.env.SMTP_SECURE === 'true',
      smtpUser: process.env.SMTP_USER || '',
      smtpPass: process.env.SMTP_PASS || '',
      emailSender: process.env.EMAIL_SENDER || ''
    };
  }

  /**
   * Load test configuration (from environment variables or defaults)
   */
  private loadTestConfig(): CredentialInterface {
    this.logger.debug('Loading test configuration');
    
    return {
      discordToken: process.env.DISCORD_TOKEN || 'test_token',
      smtpHost: process.env.SMTP_HOST || 'localhost',
      smtpPort: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
      smtpSecure: process.env.SMTP_SECURE === 'true',
      smtpUser: process.env.SMTP_USER || 'test_user@example.com',
      smtpPass: process.env.SMTP_PASS || 'test_password',
      emailSender: process.env.EMAIL_SENDER || ''
    };
  }

  /**
   * Load production configuration (from secure sources)
   */
  private loadProductionConfig(): CredentialInterface {
    this.logger.debug('Loading production configuration');
    
    // For demonstration, we'll still use environment variables but with
    // additional security checks and production-specific defaults
    
    // Validate that required production credentials are present
    const missingVars = this.getMissingEnvVars();
    if (missingVars.length > 0) {
      this.logger.error(`Credentials - missing required production environment variable: ${missingVars.join(', ')}`);
      throw new Error(`Missing required production credentials: ${missingVars.join(', ')}`);
    }

    return {
      discordToken: process.env.DISCORD_TOKEN || '',
      smtpHost: process.env.SMTP_HOST || 'localhost',
      smtpPort: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
      smtpSecure: process.env.SMTP_SECURE === 'true',
      smtpUser: process.env.SMTP_USER || '',
      smtpPass: process.env.SMTP_PASS || '',
      emailSender: process.env.EMAIL_SENDER || ''
    };
  }

  /**
   * Get list of missing environment variables
   */
  getMissingEnvVars(): string[] {
    let missingVars = [];
    for (const varName of this.requiredEnvVars) {
      if (!process.env[varName]) {
        this.logger.error(`Missing required production environment variable: ${varName}`);
        missingVars.push(varName);
      }
    }

    return missingVars;
  }

  /**
   * Check if this is a secure environment
   */
  needsSecurity(): boolean {
    return this.environment === 'production' && 
           process.env.NODE_ENV === 'production';
  }
}