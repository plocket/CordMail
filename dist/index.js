"use strict";
/**
 * CordMail - Bridge between Discord and email threads
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bot_1 = __importDefault(require("./bot"));
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
async function main() {
    console.log('Starting CordMail bot...');
    const bot = new bot_1.default();
    const initialized = await bot.initialize();
    if (!initialized) {
        console.error('Failed to initialize bot. Exiting.');
        process.exit(1);
    }
    console.log('CordMail bot is running!');
}
// Handle unhandled promise rejections
process.on('unhandledRejection', error => {
    console.error('Unhandled Rejection:', error);
    process.exit(1);
});
// Handle uncaught exceptions
process.on('uncaughtException', error => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});
// Start the bot
main().catch(console.error);
