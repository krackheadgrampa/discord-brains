const { REST, Routes, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();

// const commands = [
//   new SlashCommandBuilder()
//     .setName('ping')
//     .setDescription('Replies with Pong!')
//     .toJSON()
// ];
// const commands = [
//   new SlashCommandBuilder()
//     .setName('quiz')
//     .setDescription('Generate a quiz')
//     .addStringOption(option =>
//       option.setName('input')
//         .setDescription('Enter topic')
//         .setRequired(true)
//     )
//     .toJSON()
// ];

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Replies with Pong!')
    .toJSON(),

  new SlashCommandBuilder()
    .setName('quiz')
    .setDescription('Generate a quiz')
    .addStringOption(option =>
      option.setName('input')
        .setDescription('Enter topic')
        .setRequired(true)
    )
    .toJSON(),

    new SlashCommandBuilder()
     .setName('notes')
     .setDescription('Generate notes')
     .addStringOption(option =>
      option.setName('input')
       .setDescription('enter topic')
       .setRequired(true)
     )
     .toJSON(),
     

    new SlashCommandBuilder()
      .setName('room')
      .setDescription('does shambles')
      .toJSON()
];
const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('Started refreshing commands...');

    await rest.put(
Routes.applicationGuildCommands(
  '1485526953539665971', // your application ID
  '1487781217712607265'       // 👈 IMPORTANT
),      { body: commands }
    );

    console.log('Commands registered successfully!');
  } catch (error) {
    console.error(error);
  }
})();