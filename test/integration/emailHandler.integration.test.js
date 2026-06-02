const { expect } = require('chai');
const fs = require('fs');

// Import the module to test - use the built version since that's what gets executed
const emailHandlerModule = require('../../dist/emailHandler');
const EmailHandler = emailHandlerModule.EmailHandler;

describe('EmailHandler Integration Tests', function() {
  let emailHandler;
  
  beforeEach(function() {
    // Create a fresh instance for each test
    emailHandler = new EmailHandler('logs/test.log');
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

  it('should validate email addresses properly', function() {
    const validEmails = [
      'test@example.com',
      'user.name@domain.co.uk',
      'user+tag@example.org'
    ];
    
    const invalidEmails = [
      'invalid-email',
      '@example.com',
      'test@',
      'test..test@example.com'
    ];
    
    // Test valid emails
    validEmails.forEach(email => {
      expect(emailHandler.validateEmail(email)).to.be.true;
    });
    
    // Test invalid emails
    invalidEmails.forEach(email => {
      expect(emailHandler.validateEmail(email)).to.be.false;
    });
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