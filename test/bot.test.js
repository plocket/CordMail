const { expect } = require('chai');
const fs = require('fs');
const { GatewayIntentBits } = require('discord.js');

// Import the module to test - use the built version since that's what gets executed
const botModule = require('../dist/bot');
const CordMailBot = botModule.default || botModule;

describe('CordMailBot', function() {
  let bot;
  
  beforeEach(function() {
    // Create a fresh instance for each test
    bot = new CordMailBot();
  });

  it('should initialize with proper configuration', function() {
    expect(bot).to.be.an.instanceOf(CordMailBot);
    expect(bot.config).to.have.property('token');
    expect(bot.config).to.have.property('intents');
    expect(bot.config).to.have.property('logging');
  });

  it('should create logs directory on initialization', function() {
    // Check if logs directory exists
    const logsDirExists = fs.existsSync('logs');
    expect(logsDirExists).to.be.true;
  });

  it('should have proper intents configured', function() {
    const expectedIntents = [
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
      GatewayIntentBits.Guilds
    ];
    
    expect(bot.config.intents).to.have.lengthOf(3);
    expect(bot.config.intents).to.include(GatewayIntentBits.GuildMessages);
    expect(bot.config.intents).to.include(GatewayIntentBits.MessageContent);
    expect(bot.config.intents).to.include(GatewayIntentBits.Guilds);
  });

  it('should have logging configuration', function() {
    expect(bot.config.logging).to.have.property('level');
    expect(bot.config.logging).to.have.property('file');
  });

  it('should return proper status before initialization', function() {
    const status = bot.getStatus();
    expect(status).to.equal('Not initialized');
  });

  it('should handle logging properly', function() {
    // Test that log method exists
    expect(bot).to.have.property('log');
    expect(bot.log).to.be.a('function');
  });

  it('should use the correct Discord token from environment', function() {
    // Verify that the token is loaded from environment variables
    const token = process.env.DISCORD_TOKEN;
    expect(token).to.exist;
    expect(token).to.not.be.empty;
    
    // The bot should have the same token
    expect(bot.config.token).to.equal(token);
  });
});