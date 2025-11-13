import { REST, Routes } from "discord.js";
import "dotenv/config";

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log("🗑 Menghapus GLOBAL slash commands...");

    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: [] } // kosongkan global command list
    );

    console.log("✅ Semua GLOBAL commands berhasil dihapus.");
  } catch (err) {
    console.error("❌ Error:", err);
  }
})();
