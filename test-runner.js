/**
 * Test runner for CordMail
 * This file is used to run tests with TypeScript support
 */

const { execSync } = require('child_process');

// Compile TypeScript files for testing
try {
  console.log('Compiling TypeScript files...');
  execSync('tsc -p tsconfig.test.json', { stdio: 'inherit' });
  console.log('Compilation successful!');
} catch (error) {
  console.error('Compilation failed:', error);
  process.exit(1);
}

// Run the tests
try {
  console.log('Running tests...');
  execSync('npx mocha dist/test/bot.test.js', { stdio: 'inherit' });
  console.log('Tests completed successfully!');
} catch (error) {
  console.error('Tests failed:', error);
  process.exit(1);
}