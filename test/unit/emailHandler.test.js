const { expect } = require('chai');
const sinon = require('sinon');
const fs = require('fs');

// Import the module to test
const { Config } = require('../../dist/Config');
const { CredentialManager } = require('../../dist/credentialManager');
const { EmailHandler } = require('../../dist/emailHandler');

describe('EmailHandler', function() {
  let config;
  let credentials;
  let mockLogger;
  let emailHandler;
  let mockTransporter;

  beforeEach(function() {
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

    mockTransporter = {
      verify: sinon.stub().resolves(true),
      sendMail: sinon.stub().resolves({ messageId: 'test-message-id' })
    };

    // Create email handler instance with mocked dependencies
    emailHandler = new EmailHandler(mockLogger, credentials);
  });

  describe('Initialization', function() {
    it('should initialize with proper configuration', function() {
      // The constructor should set up the logger and config
      expect(emailHandler).to.be.an.instanceOf(EmailHandler);
    });

    it('should validate SMTP configuration', function() {
      // This test ensures proper validation of SMTP config
      expect(emailHandler.smtpConfig).to.have.property('host');
    });
  });

  describe('Email Sending', function() {
    it('should send email successfully', async function() {
      // Mock the transporter to return a successful result
      emailHandler.transporter = mockTransporter;

      const result1 = await emailHandler.sendEmail(
        'test@example.com',
        'Test Subject',
        'Test content'
      );

      expect(result1).to.have.property('messageId');
      expect(result1.messageId).to.equal('test-message-id');
      expect(mockTransporter.sendMail.calledOnce).to.be.true;
    });

    it('should handle email sending failure gracefully', async function() {
      // Mock transporter to fail
      const failingTransporter = {
        verify: sinon.stub().resolves(true),
        sendMail: sinon.stub().rejects(new Error('SMTP connection failed'))
      };
      
      emailHandler.transporter = failingTransporter;

      const result2 = await emailHandler.sendEmail(
        'test@example.com',
        'Test Subject',
        'Test content'
      );

      expect(result2).to.be.false;
      expect(mockLogger.error.calledOnce).to.be.true;
    });
  });

  describe('Email Validation', function() {
    it('should validate valid email addresses correctly', function() {
      const validEmails = [
        'user@example.com',
        'test.email@domain.co.uk',
        'user+tag@domain.org'
      ];

      validEmails.forEach(email => {
        const result3 = emailHandler.validateEmail(email);
        expect(result3).to.be.an('object');
        expect(result3.isValid).to.be.true;
      });
    });

    it('should reject invalid email addresses', function() {
      const invalidEmails = [
        'invalid-email',
        '@domain.com',
        'user@',
        'user..name@domain.com', // Consecutive dots
        'user@domain.', // Trailing dot
        '.user@domain.com' // Leading dot
      ];

      invalidEmails.forEach(email => {
        const result4 = emailHandler.validateEmail(email);
        expect(result4).to.be.an('object');
        expect(result4.isValid).to.be.false;
      });
    });
  });

  describe('Content Formatting', function() {
    it('should format email content with basic message info', function() {
      const mockMessage = {
        author: { username: 'TestUser' },
        createdAt: new Date('2023-01-01T00:00:00Z'),
        content: 'Test message content'
      };

      // Note: This would require mocking the generateDiscordLink method
      const formattedContent = emailHandler.formatEmailContent(mockMessage, {});
      
      expect(formattedContent).to.contain('From: TestUser');
      expect(formattedContent).to.contain('Test message content');
    });
  });

  describe('Error Handling', function() {
    it('should log errors appropriately during initialization', async function() {
      // This test verifies that errors are logged properly
      const invalidConfig = {
        host: null,
        port: 587,
        secure: false,
        auth: { user: 'test', pass: 'password' }
      };

      // Create a new instance with invalid config
      const handlerWithInvalidConfig = new EmailHandler(mockLogger, invalidConfig);
      
      // Try to initialize with invalid config
      const result5 = await handlerWithInvalidConfig.initialize();
      
      expect(result5, 'Initializer should have returned false, but did not').to.be.false;
      expect(mockLogger.error.calledOnce, 'Error log should have been called, but was not').to.be.true;
    });
  });

  describe('Discord Link Generation', function() {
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
  });

  describe('SMTP Configuration', function() {
    it('should return SMTP configuration', function() {
      const config = emailHandler.getSmtpConfig();
      expect(config).to.be.an('object');
    });
  });
});