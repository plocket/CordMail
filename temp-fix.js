const fs = require('fs');

// Read the current file content
let content = fs.readFileSync('src/bot.ts', 'utf8');

// Replace the problematic line
content = content.replace(
  "if (this.client.ready) return 'Ready';",
  "if (this.client?.readyAt) return 'Ready';"
);

// Write the fixed content back to file
fs.writeFileSync('src/bot.ts', content, 'utf8');

console.log("Fixed the TypeScript error in bot.ts");