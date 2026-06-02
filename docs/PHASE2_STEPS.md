### Phase 2: Core Infrastructure Development
Avoid mocks during testing.
1. Create Discord bot foundation:
   - Initialize Discord client with required permissions
   - Set up GitHub workflow manual trigger to search Discord threads for `+<one or more email addresses>`
   - Write tests for basic command handling
   - Implement basic command handling
   - Troubleshoot code that fails tests
2. Configure email handler:
   - Set up IMAP/SMTP connections
   - Write tests for email processing modules for incoming/outgoing messages
   - Create email processing modules for incoming/outgoing 
   - Troubleshoot code that fails tests
   - Write tests for secure credential handling (without actual credentails)
   - Implement secure credential handling (without actual credentials)
   - Troubleshoot code that fails tests
3. Establish database layer:
   - Design schema for user mappings and conversation metadata
   - Write tests for basic CRUD operations
   - Implement basic CRUD operations
   - Troubleshoot code that fails tests
   - Write tests for connection management
   - Set up connection management
   - Troubleshoot code that fails tests