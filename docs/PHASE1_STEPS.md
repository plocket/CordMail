# Next Steps - Phase 2, Step 1: Create Discord Bot Foundation

This document provides detailed substeps for implementing the Discord bot foundation as outlined in Phase 2, step 1 of the development plan.

## Implementation Clarifications

### 1. Initialize Discord Client
- Created Discord client with proper configuration including:
  - Required intents: `GUILD_MESSAGES`, `MESSAGE_CONTENT`, `GUILDS`
  - Environment variable configuration using dotenv
  - Basic error handling for client initialization
  - Logging for client connection status
- For the initial implementation, I've focused on core functionality and will expand as needed
- Added proper error handling for authentication failures and connection issues

## Overview
The goal is to establish a functional Discord bot that can:
- Initialize with required permissions and configuration
- Listen for Discord messages containing email addresses (`+<email-address>`)
- Process commands and trigger email sending functionality
- Handle basic command processing and error management

## Workflow

When taking on a task use the following workflow:

1. Ask any necessary questions needed for critical functionality
1. Document the clarifications in this document
1. Use TDD practices outlined in the "TDD Testing" section to write tests
1. Write code using typescript types
1. Run tests
1. If tests fail, edit the code and rerun tests
1. Ask for permission to commit

## Logging

Implement comprehensive logging and debugging capabilities as we develop.

## TDD Testing

Use a TDD model, including tests for logging and validating error handling. Before each code change, write tests, then write code that will pass the tests. After writing the code, troubleshoot until all tests pass.

Use abstractions that lets most code get tested with unit tests.

Avoid mocks. Before starting code that needs integration with servers, ask for credentials so that we can continue to follow TDD best practices.

Address edge cases.

## Detailed Substeps

### 1. Initialize Discord Client
- Create Discord client instance with proper configuration
- Set up required intents: `GUILD_MESSAGES`, `MESSAGE_CONTENT`, `MESSAGE_ATTACHMENTS`
- Configure bot token as environment variable (using dotenv)
- Implement basic error handling for client initialization
- Add logging for client connection status

### 2. Set Up Event Handling System
- Create event handler structure to process Discord messages
- Implement message creation event listener
- Configure message update and delete event handlers
- Set up ready event for bot initialization confirmation
- Create error event handler for Discord API errors

### 3. Implement Command Detection Logic
- Parse incoming Discord messages for `+<email-address>` pattern
- Extract email addresses from message content
- Validate email address format using regex patterns
- Handle multiple email addresses in single message
- Implement command pattern recognition for future expansion

### 4. Create Message Processing Pipeline
- Define message structure for processing (author, content, timestamp)
- Implement attachment handling logic for supported file types
- Create message digest generation for mid-thread triggers (author + timestamp)
- Set up message content formatting for email conversion
- Implement size validation for message processing

### 5. Set Up GitHub Workflow Integration
- Create workflow file (e.g., `.github/workflows/discord-trigger.yml`)
- Configure manual trigger for Discord thread search
- Define environment variables for GitHub workflow
- Add instructions on how to get webhook endpoint
0 Implement webhook endpoint
- Create workflow matrix for different Discord server configurations

### 6. Write Basic Command Handling
- Implement command structure with `+` prefix recognition
- Create command response system for user feedback
- Set up basic help command for bot usage instructions
- Implement status check command for bot health monitoring
- Create error response system for invalid commands

### 7. Refine Code
- Optimize message parsing performance for large messages
- Address edge cases in email address extraction
- Refine error messages for better user experience

## Implementation Considerations

### Security and Permissions
- Ensure bot has necessary permissions in Discord server
- Implement proper role checking for command execution (if needed)
- Handle unauthorized access gracefully

### Error Handling
- Implement retry logic for Discord API failures
- Create user-friendly error messages for common issues
- Set up admin notification system for critical errors

### Configuration Management
- Use environment variables for sensitive configuration
- Create configuration validation to prevent runtime errors
- Implement fallback values for optional configuration parameters

## Next Steps After Completion
Once this foundation is established
1. Rename this file to add a timestamp, including the time
1. Create a hand-off document
1. Archive this file

## Dependencies to Verify
If needed, ask for missing network access permissions necessary for verification of the following, then verify the following

- discord.js library version compatibility
- Node.js version requirements (v24+)
- Environment variable management with dotenv
- typescript library version compatibility
- GitHub Actions workflow configuration capabilities

## Testing Requirements
- Unit tests for message parsing and command recognition
- Integration tests for Discord API interactions
- End-to-end tests simulating real user scenarios