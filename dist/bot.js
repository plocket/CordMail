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
const eventHandlers_1 = require("./eventHandlers");
// Load environment variables
dotenv_1.default.config();
class CordMailBot {
    constructor() {
        this.client = null;
        this.commands = new discord_js_1.Collection();
        this.config = this.loadConfig();
        this.eventHandlers = null;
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
    async initialize() {
        try {
            // Create Discord client with required intents
            this.client = new discord_js_1.Client({
                intents: this.config.intents,
            });
            // Set up event handlers
            this.eventHandlers = new eventHandlers_1.EventHandlers(this.client, this.config.logging.file);
            this.eventHandlers.setupEventHandlers();
            // Connect to Discord
            await this.client.login(this.config.token);
            console.log('INFO', 'Discord bot initialized successfully');
            return true;
        }
        catch (error) {
            console.error('ERROR', 'Failed to initialize Discord bot:', error);
            return false;
        }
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
}
exports.default = CordMailBot;
