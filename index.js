const { Client, GatewayIntentBits, Collection } = require("discord.js");
const dotenv = require("dotenv");

dotenv.config();

const client = new Client({
  intents: 3276799,
});

const loadCommands = require("./loaders/loadCommands");

client.commands = new Collection();

loadCommands(client);

client.login(process.env.TOKEN);
