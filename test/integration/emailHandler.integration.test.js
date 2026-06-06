const { expect } = require('chai');
const fs = require('fs');
const sinon = require('sinon');

// Import the module to test - use the built version since that's what gets executed
const { Config } = require('../../dist/Config');
const { CredentialManager } = require('../../dist/credentialManager');
const { EmailHandler } = require('../../dist/emailHandler');

describe('EmailHandler Integration Tests', function() {
  let config;
  let credentials;
  let mockLogger;
  let emailHandler;
  
  beforeEach(function() {
    // Create fresh instances for each test
    config = new Config();
    mockLogger = {
      info: sinon.stub(),
      error: sinon.stub(),
      debug: sinon.stub(),
      warn: sinon.stub(),
      log: sinon.stub(),
      logFile: config.logFile
    };
    credentials = new CredentialManager(mockLogger, config.environment)
      .getCredentials();
    emailHandler = new EmailHandler(mockLogger, credentials);
  });

  it('should create EmailHandler instance successfully', function() {
    // This test verifies that we can create an EmailHandler instance
    // but doesn't actually connect to SMTP since we don't have real credentials
    
    expect(emailHandler).to.be.an.instanceOf(EmailHandler);
    expect(emailHandler).to.have.property('logger');
  });

  it('should have proper configuration structure', function() {
    const config = emailHandler.getSmtpConfig();
    
    // Verify basic structure exists
    expect(config).to.have.property('host');
    expect(config).to.have.property('port');
    expect(config).to.have.property('secure');
    expect(config).to.have.property('auth');
    
    // Verify auth structure
    expect(config.auth).to.have.property('user');
    expect(config.auth).to.have.property('pass');
  });

  it('should handle content formatting', function() {
    const mockMessage = {
      author: { username: 'TestUser' },
      createdAt: new Date(),
      content: 'This is a test message with **bold** and *italic* text',
      attachments: new Map()
    };
    
    const threadInfo = {
      channelName: 'TestChannel',
      threadName: 'TestThread'
    };
    
    const formattedContent = emailHandler.formatEmailContent(mockMessage, threadInfo);
    expect(formattedContent).to.be.a('string');
    
    // Verify basic content is present
    expect(formattedContent).to.include('From: TestUser');
    expect(formattedContent).to.include('Timestamp:');
    expect(formattedContent).to.include('Discord Link:');
  });
});