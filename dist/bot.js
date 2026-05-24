"use strict";
/**
 * Discord bot initialization and core functionality
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = __importDefault(require("fs"));
// Load environment variables
dotenv_1.default.config();
class CordMailBot {
    constructor() {
        this.client = null;
        this.commands = new discord_js_1.Collection();
        this.config = this.loadConfig();
        this.setupLogging();
    }
    loadConfig() {
        // Load configuration from environment variables or defaults
        return {
            token: process.env.DISCORD_TOKEN || '',
            intents: [
                discord_js_1.GatewayIntentBits.GuildMessages,
                discord_js_1.GatewayIntentBits.MessageContent,
                discord_js_1.GatewayIntentBits.Guilds
            ],
            logging: {
                level: process.env.LOG_LEVEL || 'info',
                file: process.env.LOG_FILE || 'logs/bot.log'
            }
        };
    }
    setupLogging() {
        // Ensure logs directory exists
        if (!fs_1.default.existsSync('logs')) {
            fs_1.default.mkdirSync('logs', { recursive: true });
        }
    }
    async initialize() {
        try {
            // Create Discord client with required intents
            this.client = new discord_js_1.Client({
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
            this.log('INFO', `Logged in as ${this.client?.user?.tag}!`);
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
        // @ts-ignore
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
                fs_1.default.appendFileSync(this.config.logging.file, logMessage + '\n');
            }
            catch (error) {
                console.error('Failed to write to log file:', error);
            }
        }
    }
}
exports.default = CordMailBot;
