/**
 * Email handler for CordMail bot - handles SMTP connections and email processing
 */

import { LoggerInterface } from './logger';
import nodemailer from 'nodemailer';
import { CredentialInterface } from './credentialManager';

interface smtpConfigInterface {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

export class EmailHandler {
  private logger: LoggerInterface;
  private transporter: any; // Nodemailer transporter
  private smtpConfig: smtpConfigInterface;
  private credentials: CredentialInterface;

  constructor(logger: LoggerInterface, credentials: CredentialInterface)  {
    this.logger = logger;
    this.credentials = credentials;
    
    this.smtpConfig = {
      host: credentials.smtpHost,
      port: credentials.smtpPort,
      secure: credentials.smtpSecure,
      auth: {
        user: credentials.smtpUser,
        pass: credentials.smtpPass
      }
    };
  }

  /**
   * Initialize SMTP transporter
   */
  async initialize() {
    try {
      this.logger.info('Initializing SMTP transporter...');
      
      // Create transporter
      this.transporter = nodemailer.createTransport(this.smtpConfig);
      
      // Test the connection
      const testResult = await this.transporter.verify();
      if (testResult) {
        this.logger.info('SMTP connection verified successfully');
        return true;
      } else {
        this.logger.error('Failed to verify SMTP connection');
        return false;
      }
    } catch (error) {
      this.logger.error('Failed to initialize SMTP transporter:', error);
      return false;
    }
  }

  /**
   * Send an email using the configured SMTP settings
   */
  async sendEmail(to: string, subject: string, content: string, options?: any) {
    try {
      if (!this.transporter) {
        this.logger.error('SMTP transporter not initialized');
        return false;
      }

      const mailOptions = {
        from: this.credentials.emailSender,
        to,
        subject,
        text: content,
        ...options
      };

      const result = await this.transporter.sendMail(mailOptions);
      this.logger.info(`Email sent successfully to ${to}`);
      return result;
    } catch (error) {
      this.logger.error('Failed to send email:', error);
      return false;
    }
  }

  /**
   * Format email content according to project requirements
   */
  formatEmailContent(message: any, threadInfo: any): string {
    // Format the Discord message content for email
    let content = `From: ${message.author?.username || 'Unknown User'}\n`;
    content += `Timestamp: ${new Date(message.createdAt).toISOString()}\n`;
    content += `Discord Link: ${this.generateDiscordLink(message)}\n\n`;
    content += `${message.content || ''}\n`;

    // Handle attachments if any
    if (message.attachments && message.attachments.size > 0) {
      content += '\nAttachments:\n';
      message.attachments.forEach((attachment: any) => {
        content += `- ${attachment.name} (${attachment.url})\n`;
      });
    }

    return content;
  }

  /**
   * Generate Discord message link
   */
  generateDiscordLink(message: any): string {
    // Construct the Discord message link using available information
    if (message.guildId && message.channelId && message.id) {
      return `https://discord.com/channels/${message.guildId}/${message.channelId}/${message.id}`;
    }
    return 'https://discord.com/channels/unknown';
  }

  /**
   * Process incoming email (placeholder for future implementation)
   */
  async processIncomingEmail(email: any) {
    this.logger.debug('Processing incoming email');
    // This would be implemented to handle emails coming into the system
    // For now, just log that we received an email
    return true;
  }

  /**
   * Process outgoing email (placeholder for future implementation)
   */
  async processOutgoingEmail(email: any) {
    this.logger.debug('Processing outgoing email');
    // This would be implemented to handle emails going out from the system
    // For now, just log that we're processing an email
    return true;
  }

  /**
   * Validate email address format
   */
  validateEmail(email: string): { isValid: boolean; reasons?: string[] } {
    // More strict email validation regex - no consecutive dots and proper structure
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const isValidFormat = emailRegex.test(email);
    
    // Additional checks to ensure no consecutive dots
    const hasConsecutiveDots = /\.{2,}/.test(email);
    
    // Additional check: email should not start with a dot
    const startsWithDot = /^\./.test(email);
    
    // Collect reasons for invalidity
    const reasons: string[] = [];
    
    if (!isValidFormat) {
      reasons.push('Email format is invalid. Valid format examples: mcurie@example.com, sau.lan.wu@example.com, or JCooke+bookclub@example.com');
    }
    
    if (hasConsecutiveDots) {
      reasons.push('Email contains consecutive dots');
    }
    
    if (startsWithDot) {
      reasons.push('Email starts with a dot');
    }
    
    return {
      isValid: isValidFormat && !hasConsecutiveDots && !startsWithDot,
      reasons: reasons.length > 0 ? reasons : undefined
    };
  }

  /**
   * Get SMTP configuration for testing purposes
   */
  getSmtpConfig() {
    return this.smtpConfig;
  }
}