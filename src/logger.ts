/**
 * Logger utility for CordMail bot
 */

import fs from 'fs';
import path from 'path';

export class Logger {
  private logFile: string;

  constructor(logFile: string = 'logs/bot.log') {
    this.logFile = logFile;
    
    // Ensure logs directory exists
    const logDir = path.dirname(this.logFile);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
  }

  /**
   * Log a message with timestamp
   */
  log(level: string, ...message: any[]) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${level}: ${message.join(' ')}`;
    
    // Log to console
    console.log(logMessage);
    
    // Log to file if configured
    try {
      fs.appendFileSync(this.logFile, logMessage + '\n');
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }
  }

  /**
   * Log an info message
   */
  info(...message: any[]) {
    this.log('INFO', ...message);
  }

  /**
   * Log a debug message
   */
  debug(...message: any[]) {
    this.log('DEBUG', ...message);
  }

  /**
   * Log a warning message
   */
  warn(...message: any[]) {
    this.log('WARN', ...message);
  }

  /**
   * Log an error message
   */
  error(...message: any[]) {
    this.log('ERROR', ...message);
  }
}