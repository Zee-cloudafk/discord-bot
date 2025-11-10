import { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.once('ready', () => {
  console.log(`Bot online sebagai ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.content === '!rules') {
    const embed = new EmbedBuilder()
      .setTitle('RULES SERVER')
      .setColor('#2B2D31')
      .setDescription(`

*1. Chat di tempat yang sesuai.*

*2. No nsfw atau hal jorok.*

*3. No scam.*

*4. Follow discord tos.*

*5. Jangan promosikan produk, layanan, atau server lain tanpa izin admin.*

*Thank You!*`);
    

  await message.channel.send({ embeds: [embed]});
  }
});

client.login(process.env.TOKEN);
