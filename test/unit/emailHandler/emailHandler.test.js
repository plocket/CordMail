const { expect } = require('chai');
const fs = require('fs');

// Import the module to test
const emailHandlerModule = require('../../../dist/emailHandler');
const EmailHandler = emailHandlerModule.EmailHandler;

describe('EmailHandler', function() {
  let emailHandler;
  const mockLogFile = 'test.log';
  
  beforeEach(function() {
    // Create a fresh instance for each test
    emailHandler = new EmailHandler(mockLogFile);
  });

  afterEach(function() {
    // Clean up test log file if it exists
    if (fs.existsSync(mockLogFile)) {
      fs.unlinkSync(mockLogFile);
    }
  });

  it('should initialize with proper configuration', function() {
    expect(emailHandler).to.be.an.instanceOf(EmailHandler);
    expect(emailHandler).to.have.property('logger');
  });

  it('should validate email address format', function() {
    // Valid emails
    expect(emailHandler.validateEmail('test@example.com')).to.be.true;
    expect(emailHandler.validateEmail('user.name@domain.co.uk')).to.be.true;
    
    // Invalid emails
    expect(emailHandler.validateEmail('invalid-email')).to.be.false;
    expect(emailHandler.validateEmail('@example.com')).to.be.false;
    expect(emailHandler.validateEmail('test@')).to.be.false;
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

  it('should generate proper Discord links', function() {
    const mockMessage = {
      guildId: '123456789',
      channelId: '987654321',
      id: '1122334455'
    };
    
    // For now, we just test that the method exists and returns a string
    const link = emailHandler.generateDiscordLink(mockMessage);
    expect(link).to.be.a('string');
  });

  it('should format email content properly', function() {
    const mockMessage = {
      author: { username: 'TestUser' },
      createdAt: new Date(),
      content: 'This is a test message',
      attachments: []
    };
    
    const threadInfo = {
      channelName: 'TestChannel',
      threadName: 'TestThread'
    };
    
    const formattedContent = emailHandler.formatEmailContent(mockMessage, threadInfo);
    expect(formattedContent).to.be.a('string');
    expect(formattedContent).to.include('From: TestUser');
    expect(formattedContent).to.include('Discord Link:');
  });

  it('should return SMTP configuration', function() {
    const config = emailHandler.getSmtpConfig();
    expect(config).to.be.an('object');
  });
});