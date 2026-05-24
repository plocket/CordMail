/**
 * Configuration management for Threadhead Bridge Bot
 */

// Default configuration structure
const defaultConfig = {
  bot: {
    name: "Threadhead Bridge Bot",
    version: "1.0.0"
  },
  platforms: {
    discord: {
      enabled: false,
      token: null
    },
    telegram: {
      enabled: false,
      token: null
    },
    slack: {
      enabled: false,
      token: null
    }
  },
  logging: {
    level: "info",
    file: "logs/bot.log"
  }
};

module.exports = {
  defaultConfig
};