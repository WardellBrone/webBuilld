const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Shows a list of all available commands'),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle('webBuilld Bot — Help')
      .setDescription('Here are all available commands:')
      .addFields(
        { name: '/ping', value: 'Check the bot latency' },
        { name: '/help', value: 'Show this help message' },
        { name: '/info', value: 'Show information about this bot' },
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
