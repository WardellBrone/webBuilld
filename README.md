# webBuilld

A Discord bot for the webBuilld community.

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer
- A [Discord application and bot token](https://discord.com/developers/applications)

### Installation

1. Clone this repository and install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file and fill in your credentials:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set:
   - `DISCORD_TOKEN` — your bot token from the Discord Developer Portal
   - `CLIENT_ID` — your application's client ID
   - `GUILD_ID` — the ID of the server you want to deploy commands to

3. Register the slash commands with Discord:

   ```bash
   npm run deploy-commands
   ```

4. Start the bot:

   ```bash
   npm start
   ```

## Commands

| Command | Description |
|---------|-------------|
| `/ping` | Check the bot latency |
| `/help` | Show all available commands |
| `/info` | Show information about the bot |
