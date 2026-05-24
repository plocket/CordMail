/**
 * Simple test runner for CordMail
 * This file runs tests directly without TypeScript compilation
 */

const { execSync } = require('child_process');

// Check if we have the required dependencies
try {
  require('mocha');
  console.log('Mocha is available');
} catch (e) {
  console.log('Mocha not found. Installing...');
  execSync('npm install mocha chai', { stdio: 'inherit' });
}

// Try to run the JavaScript test file directly
try {
  console.log('Running tests with mocha...');
  execSync('npx mocha test/bot.test.js', { stdio: 'inherit' });
  console.log('Tests completed successfully!');
} catch (error) {
  console.error('Tests failed:', error);
  process.exit(1);
}