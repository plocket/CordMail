const { expect } = require('chai');
const sinon = require('sinon');

// Import the module to test
const { Config } = require('../../dist/Config');
const { EventHandlers } = require('../../dist/eventHandlers');

describe('EventHandlers', function() {
  let eventHandlers;
  let mockLogger;
  let mockClient;

  beforeEach(function() {
    // Create a mock logger
    let config = new Config();
    mockLogger = {
      info: sinon.stub(),
      error: sinon.stub(),
      debug: sinon.stub(),
      warn: sinon.stub(),
      log: sinon.stub(),
      logFile: config.logFile
    };

    // Create a mock client
    mockClient = {
      on: sinon.stub(),
      user: { tag: 'TestBot#0001' }
    };

    // Create event handlers instance with mocked dependencies
    eventHandlers = new EventHandlers(mockLogger, mockClient);
  });

  describe('Initialization and Setup', function() {
    it('should initialize with proper client reference', function() {
      expect(eventHandlers, 'Not an instance of EventHandler').to.be.an.instanceOf(EventHandlers);
      expect(eventHandlers.client, 'eventHandlers.client is not assigned correctly to mockClient').to.equal(mockClient);
    });

    it('should set up event handlers correctly', function() {
      // The setupEventHandlers method should register event listeners
      eventHandlers.setupEventHandlers();
      
      // Verify that the client.on method was called to set up handlers
      expect(mockClient.on.called).to.be.true;
    });
  });

  describe('Post Creation Handling', function() {
    it('should handle post creation without errors', async function() {
      const mockPost = {
        author: { bot: false },
        content: 'Test message',
        channel: { name: 'test-channel' }
      };

      // This should not throw an error
      await eventHandlers.handlePostCreate(mockPost);
      
      expect(mockLogger.info.calledOnce).to.be.true;
    });

    it('should skip bot posts', async function() {
      const mockBotPost = {
        author: { bot: true },
        content: 'Bot message',
        channel: { name: 'test-channel' }
      };

      // This should return early without processing
      await eventHandlers.handlePostCreate(mockBotPost);
      
      // Should not have logged anything about the post
      expect(mockLogger.info.called).to.be.false;
    });

    it('should detect email triggers in posts', async function() {
      const mockPost = {
        author: { bot: false },
        content: 'Contact me at test@example.com for more info',
        channel: { name: 'test-channel' }
      };

      await eventHandlers.handlePostCreate(mockPost);
      
      // Should have logged about email trigger detection
      expect(mockLogger.info.called).to.be.true;
    });
  });

  describe('Post Update Handling', function() {
    it('should handle post updates without errors', async function() {
      const mockOldPost = { content: 'Old content' };
      const mockNewPost = { content: 'Updated content', author: { bot: false } };

      // This should not throw an error
      await eventHandlers.handlePostUpdate(mockOldPost, mockNewPost);
      
      expect(mockLogger.info.calledOnce).to.be.true;
    });

    it('should skip bot post updates', async function() {
      const mockOldPost = { content: 'Old content' };
      const mockNewPost = { content: 'Updated content', author: { bot: true } };

      // This should return early without processing
      await eventHandlers.handlePostUpdate(mockOldPost, mockNewPost);
      
      // Should not have logged anything about the update
      expect(mockLogger.info.called).to.be.false;
    });
  });

  describe('Post Deletion Handling', function() {
    it('should handle post deletions without errors', async function() {
      const mockPost = {
        author: { bot: false },
        content: 'Deleted content'
      };

      // This should not throw an error
      await eventHandlers.handlePostDelete(mockPost);
      
      expect(mockLogger.info.calledOnce).to.be.true;
    });

    it('should skip bot post deletions', async function() {
      const mockPost = {
        author: { bot: true },
        content: 'Deleted content'
      };

      // This should return early without processing
      await eventHandlers.handlePostDelete(mockPost);
      
      // Should not have logged anything about the deletion
      expect(mockLogger.info.called).to.be.false;
    });
  });

  describe('Processing Methods', function() {
    it('should have processPost method', function() {
      expect(eventHandlers.processPost).to.be.a('function');
    });

    it('should have processUpdatedPost method', function() {
      expect(eventHandlers.processUpdatedPost).to.be.a('function');
    });

    it('should have processDeletedPost method', function() {
      expect(eventHandlers.processDeletedPost).to.be.a('function');
    });

    it('should process posts without errors', async function() {
      const mockPost = { content: 'Test post' };
      
      // These should not throw errors
      await eventHandlers.processPost(mockPost);
      await eventHandlers.processUpdatedPost(mockPost, mockPost);
      await eventHandlers.processDeletedPost(mockPost);
      
      expect(mockLogger.debug.calledThrice).to.be.true;
    });
  });

  describe('Error Handling', function() {
    it('should handle errors in post creation gracefully', async function() {
      // Mock a method that will throw an error
      const originalProcessPost = eventHandlers.processPost;
      
      eventHandlers.processPost = sinon.stub().rejects(new Error('Processing failed'));
      
      const mockPost = {
        author: { bot: false },
        content: 'Test message'
      };

      // This should handle the error gracefully
      await eventHandlers.handlePostCreate(mockPost);
      
      expect(mockLogger.error.calledOnce).to.be.true;
      
      // Restore original method
      eventHandlers.processPost = originalProcessPost;
    });
  });
});