/**
 * Discord bot initialization and core functionality
 */
import { Client, GatewayIntentBits, Collection } from 'discord.js';
import dotenv from 'dotenv';
import fs from 'fs';
// Load environment variables
dotenv.config();
class CordMailBot {
    client;
    commands;
    config;
    constructor() {
        this.client = null;
        this.commands = new Collection();
        this.config = this.loadConfig();
        this.setupLogging();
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
    setupLogging() {
        // Ensure logs directory exists
        if (!fs.existsSync('logs')) {
            fs.mkdirSync('logs', { recursive: true });
        }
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
            this.log('INFO', 'Discord bot initialized successfully');
            return true;
        }
        catch (error) {
            this.log('ERROR', 'Failed to initialize Discord bot:', error);
            return false;
        }
    }
    setupEventHandlers() {
        // Handle client ready event
        this.client?.on('ready', () => {
            this.log('INFO', `Logged in as ${this.client?.user.tag}!`);
        });
        // Handle errors
        this.client?.on('error', (error) => {
            this.log('ERROR', 'Discord client error:', error);
        });
        // Handle disconnect
        this.client?.on('disconnect', () => {
            this.log('WARN', 'Discord client disconnected');
        });
        // Handle connection close
        this.client?.on('close', (event) => {
            this.log('WARN', 'Discord client connection closed:', event);
        });
    }
    // Method to get bot status
    getStatus() {
        if (!this.client)
            return 'Not initialized';
        if (this.client?.readyAt)
            return 'Ready';
        return 'Connecting';
    }
    // Method to log messages
    log(level, ...message) {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] ${level}: ${message.join(' ')}`;
        // Log to console
        console.log(logMessage);
        // Log to file if configured
        if (this.config.logging.file) {
            try {
                fs.appendFileSync(this.config.logging.file, logMessage + '\n');
            }
            catch (error) {
                console.error('Failed to write to log file:', error);
            }
        }
    }
}
export default CordMailBot;
