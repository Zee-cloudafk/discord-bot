import fs from "fs";
import path from "path";
import { REST, Routes } from "discord.js";
import "dotenv/config";

const commands = [];
const commandsPath = path.resolve("commands");
const files = fs.readdirSync(commandsPath);

for (const file of files) {
  if (!file.endsWith(".js")) continue;

  const cmd = await import(`./commands/${file}`);

  if (!cmd.default?.data) {
    console.log(`⚠ Skip: ${file} (tidak valid)`);
    continue;
  }

  commands.push(cmd.default.data.toJSON());
}

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

console.log("📌 Registering slash commands...");

await rest.put(
  Routes.applicationGuildCommands(
    process.env.CLIENT_ID,
    process.env.GUILD_ID
  ),
  { body: commands }
);

console.log("✅ Slash commands updated!");
