const Mocha = require('mocha');
const fs = require('fs');
const path = require('path');

// Create a new Mocha instance
const mocha = new Mocha();

// Add each .test.js file to the test suite
const testFiles = fs.readdirSync('./test').filter(file => file.endsWith('.test.js'));

testFiles.forEach(file => {
  mocha.addFile(path.join('./test', file));
});

// Run the tests
mocha.run(function(failures) {
  console.log(`${failures} test(s) failed.`);
  process.exit(failures > 0 ? 1 : 0);
});