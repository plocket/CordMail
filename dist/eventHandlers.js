"use strict";
/**
 * Event handlers for CordMail bot
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventHandlers = void 0;
const fs_1 = __importDefault(require("fs"));
class EventHandlers {
    constructor(client, logFile = 'logs/bot.log') {
        this.client = client;
        this.logFile = logFile;
        // Ensure logs directory exists
        if (!fs_1.default.existsSync('logs')) {
            fs_1.default.mkdirSync('logs', { recursive: true });
        }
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
            this.log('INFO', `Logged in as ${this.client.user?.tag}!`);
        });
        // Handle errors
        this.client.on('error', (error) => {
            this.log('ERROR', 'Discord client error:', error);
        });
        // Handle disconnect
        this.client.on('disconnect', () => {
            this.log('WARN', 'Discord client disconnected');
        });
        // Handle connection close
        this.client.on('close', (event) => {
            this.log('WARN', 'Discord client connection closed:', event);
        });
    }
    // Handle message creation with logging and error handling
    async handleMessageCreate(message) {
        try {
            // Skip bot messages
            if (message.author?.bot) {
                return;
            }
            this.log('INFO', `Message created in ${message.channel?.name || 'Unknown Channel'} by ${message.author?.tag}: "${message.content}"`);
            // Process the message (this would be where we implement the email thread logic)
            await this.processMessage(message);
        }
        catch (error) {
            this.log('ERROR', 'Error handling message creation:', error);
            // Handle the error appropriately - perhaps notify admin or retry logic
        }
    }
    // Handle message updates with logging and error handling
    async handleMessageUpdate(oldMessage, newMessage) {
        try {
            // Skip bot messages
            if (newMessage.author?.bot) {
                return;
            }
            this.log('INFO', `Message updated in ${newMessage.channel?.name || 'Unknown Channel'} by ${newMessage.author?.tag}`);
            // Process the updated message (this would be where we implement the email thread logic)
            await this.processUpdatedMessage(oldMessage, newMessage);
        }
        catch (error) {
            this.log('ERROR', 'Error handling message update:', error);
        }
    }
    // Handle message deletions with logging and error handling
    async handleMessageDelete(message) {
        try {
            // Skip bot messages
            if (message.author?.bot) {
                return;
            }
            this.log('INFO', `Message deleted in ${message.channel?.name || 'Unknown Channel'} by ${message.author?.tag}`);
            // Process the deleted message (this would be where we implement the email thread logic)
            await this.processDeletedMessage(message);
        }
        catch (error) {
            this.log('ERROR', 'Error handling message deletion:', error);
        }
    }
    // Method to process new messages (placeholder for actual logic)
    async processMessage(message) {
        // This is where the actual CordMail logic would go
        // For now, just log that we received a message to process
        this.log('DEBUG', `Processing new message from ${message.author?.tag}`);
    }
    // Method to process updated messages (placeholder for actual logic)
    async processUpdatedMessage(oldMessage, newMessage) {
        // This is where the actual CordMail logic would go for updates
        this.log('DEBUG', `Processing updated message from ${newMessage.author?.tag}`);
    }
    // Method to process deleted messages (placeholder for actual logic)
    async processDeletedMessage(message) {
        // This is where the actual CordMail logic would go for deletions
        this.log('DEBUG', `Processing deleted message from ${message.author?.tag}`);
    }
    // Method to log messages
    log(level, ...message) {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] ${level}: ${message.join(' ')}`;
        // Log to console
        console.log(logMessage);
        // Log to file if configured
        try {
            fs_1.default.appendFileSync(this.logFile, logMessage + '\n');
        }
        catch (error) {
            console.error('Failed to write to log file:', error);
        }
    }
}
exports.EventHandlers = EventHandlers;
