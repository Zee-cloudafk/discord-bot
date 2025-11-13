import { Client, GatewayIntentBits, Events, Collection } from "discord.js";
import fs from "fs";
import path from "path";
import { askAI } from "./utils/ai.js";
import "dotenv/config";


const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();

// === Load commands ===
const commandsPath = path.resolve("commands");
const files = fs.readdirSync(commandsPath);

for (const file of files) {
  if (!file.endsWith(".js")) continue;
  const command = await import(`./commands/${file}`);

  if (!command.default?.data || !command.default?.execute) {
    console.log(`⚠ Skip: ${file}`);
    continue;
  }

  client.commands.set(command.default.data.name, command.default);
}

client.once(Events.ClientReady, () => {
  console.log(`🔥 Bot online sebagai ${client.user.tag}`);
});

// === Slash commands handler ===
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (err) {
    console.error(err);
    if (interaction.deferred)
      interaction.editReply("Error terjadi 😭");
    else
      interaction.reply("Error terjadi 😭");
  }
});

// === Mention AI Chat ===
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (message.mentions.has(client.user)) {
    const prompt = message.content.replace(`<@${client.user.id}>`, "").trim();

    if (!prompt) return message.reply("iya kenapa? 😗");

    message.channel.sendTyping();
    const reply = await askAI(message.author.id, prompt);

    message.reply(reply);
  }
});

client.login(process.env.TOKEN);
