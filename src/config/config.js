/**
 * Configuration management for CordMail
 */

// Default configuration structure
const defaultConfig = {
  bot: {
    name: "CordMail",
    version: "0.1.0"
  },
  logging: {
    level: "info",
    file: "logs/bot.log"
  }
};

module.exports = {
  defaultConfig
};