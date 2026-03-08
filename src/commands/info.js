const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('info')
    .setDescription('Shows information about this bot'),
  async execute(interaction) {
    const commandCount = fs
      .readdirSync(path.join(__dirname))
      .filter((f) => f.endsWith('.js')).length;

    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle('webBuilld Bot')
      .setDescription('A Discord bot for the webBuilld community.')
      .addFields(
        { name: 'Version', value: '1.0.0', inline: true },
        { name: 'Library', value: 'discord.js v14', inline: true },
        { name: 'Commands', value: String(commandCount), inline: true },
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
