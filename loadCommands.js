const { readdirSync } = require("node:fs");

module.exports = (client) => {
  const dirsCommands = readdirSync("./commands/");
  let count = 0;

  for (const dir of dirsCommands) {
    const fileDirs = readdirSync(`./commands/${dir}/`);

    for (const file of fileDirs) {
      if (!file.endsWith(".js")) continue;

      const command = require(`../commands/${dir}/${file}`);

      client.commands.set(command.name, command);
      count++;
    }
  }

  console.log(`Loaded ${count} commands!`);
};
