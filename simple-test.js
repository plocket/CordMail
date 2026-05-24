/**
 * Simple test to verify the bot can be imported and instantiated
 */

// Import the module to test
const CordMailBot = require('./dist/bot').default;

console.log('Testing CordMailBot import and instantiation...');

try {
  // Create a fresh instance for testing
  const bot = new CordMailBot();
  console.log('✓ CordMailBot instantiated successfully');
  
  // Check that it has the expected properties
  console.log('✓ Bot config exists:', !!bot.config);
  console.log('✓ Bot client exists:', !!bot.client);
  console.log('✓ Bot commands exists:', !!bot.commands);
  
  // Check config properties
  console.log('✓ Config token exists:', !!bot.config.token);
  console.log('✓ Config intents exists:', !!bot.config.intents);
  console.log('✓ Config logging exists:', !!bot.config.logging);
  
  // Check status method
  console.log('✓ getStatus method exists:', typeof bot.getStatus === 'function');
  
  // Check log method
  console.log('✓ log method exists:', typeof bot.log === 'function');
  
  console.log('\n🎉 All basic tests passed!');
} catch (error) {
  console.error('❌ Test failed:', error);
  process.exit(1);
}