require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log('✅ Bot is online');
});

// // 👇 THIS IS THE IMPORTANT PART
// client.on('interactionCreate', async interaction => {
//   console.log('Interaction received');
//     if (!interaction.isChatInputCommand()) return;

//   if (interaction.commandName === 'ping') {
//     await interaction.reply('Pong! 🏓');
//   }
// });
// client.on('interactionCreate', async interaction => {
//   if (!interaction.isChatInputCommand()) return;

//   const commandName = interaction.commandName;
//   const input = interaction.options.getString('input');

//   let response = '';

//   if (commandName === 'quiz') {
//     response = `🧠 Quiz for: ${input}\nQ1. Dummy question?\nA) 1 B) 2 C) 3 D) 4\nAnswer: A`;
//   }

//   await interaction.reply(response);
// });

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const commandName = interaction.commandName;
  let response = '';

  // 🟢 PING COMMAND
  if (commandName === 'ping') {
    response = 'Pong! 🏓';
  }

  // 🔵 QUIZ COMMAND
  if (commandName === 'quiz') {
    const input = interaction.options.getString('input');
    response = `🧠 Quiz for: ${input}\nQ1. Dummy question?\nA) 1 B) 2 C) 3 D) 4\nAnswer: A`;
  }
  //trying room
  if(commandName==='room'){
    response='Shambals!';
  }

//notes
if(commandNmae==='notes'){
  const input=interaction.options.getString('input');
  response = 'nhi dunganode';
}

  await interaction.reply(response);
});
client.login(process.env.TOKEN);