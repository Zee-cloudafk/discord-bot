import { SlashCommandBuilder } from "discord.js";
import { userMemory } from "../utils/memory.js";
import { personalities } from "../utils/personality.js";

export default {
  data: new SlashCommandBuilder()
    .setName("setstyle")
    .setDescription("Ganti gaya ngobrol AI kamu")
    .addStringOption(option =>
      option
        .setName("gaya")
        .setDescription("Pilih gaya ngobrol AI")
        .setRequired(true)
        .addChoices(
          { name: "Santai", value: "santai" },
          { name: "Pacar", value: "pacar" },
          { name: "Tsundere", value: "tsundere" }
        )
    ),

  async execute(interaction) {
    const gaya = interaction.options.getString("gaya");

    let memory = userMemory.get(interaction.user.id) || {
      style: "santai",
      history: [],
    };

    memory.style = gaya;
    userMemory.set(interaction.user.id, memory);

    return interaction.reply({
      content: `✨ Gaya ngobrol kamu sekarang **${gaya}** 😏`,
      flags: 64, // ephemeral message
    });
  }
};
