# CordMail

A bridge between Discord and email threads. Currently in development. When complete, it will meet the expectations below.

## Overview

CordMail is a Discord bot that allows users to send emails directly from Discord by using the `+<email-address>` command pattern. The bot can:

- Listen for Discord messages containing email addresses (`+<email-address>`)
- Process commands and trigger email sending functionality
- Handle basic command processing and error management

## Features

- Initialize with required permissions and configuration
- Listen for Discord messages containing email addresses (`+<email-address>`)
- Process commands and trigger email sending functionality
- Handle basic command processing and error management

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your Discord bot token:
```bash
DISCORD_TOKEN=your_discord_bot_token_here
```

## Usage

1. Build the project:
```bash
npm run build
```

2. Start the bot:
```bash
npm start
```

3. In a Discord channel, send a message with the pattern:
```
+email@example.com
```

## Development

This project uses:
- Node.js
- discord.js library
- dotenv for environment configuration
- TypeScript (with type definitions)

## Project Structure

- `index.ts` - Main entry point
- `src/bot.ts` - Discord bot implementation
- `src/config/config.js` - Configuration management

## Contributing

Please read the [CONTRIBUTING.md](CONTRIBUTING.md) file for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.