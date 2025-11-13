import { SlashCommandBuilder } from "discord.js";
import { userMemory } from "../utils/memory.js";

export default {
  data: new SlashCommandBuilder()
    .setName("resetmemory")
    .setDescription("Hapus memory chat AI kamu"),

  async execute(interaction) {
    userMemory.delete(interaction.user.id);

    return interaction.reply({
      content: "🧹 Memory kamu sudah aku hapus yaa.",
      flags: 64, // ephemeral
    });
  }
};
