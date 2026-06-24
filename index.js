const axios = require("axios");
require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/quickslackresponses-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});
app.command("/quickslackresponses-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});
app.command("/quickslackresponses-randompkmn", async ({ ack, respond }) => {
  await ack();

  try {
    const randomnumber = Math.floor(Math.random() * 1025) + 1;
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomnumber}`);
    
    await respond({ text: `Random Pokémon:\n${response.data.name}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a random Pokémon." });
  }
});
app.command("/quickslackresponses-weatherny", async ({ ack, respond }) => {
  await ack();
  try {
    const response = await axios.get(`https://goweather.xyz/v2/weather/NewYork`);
    
    await respond({ text: `Current Weather in New York:\n${response.data.description}` });
  } catch (err) {
    await respond({ text: "Failed to fetch weather information." });
  }
});
app.command("/quickslackresponses-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/quickslackresponses-ping - Check bot latency
/quickslackresponses-catfact - Get a cat fact
/quickslackresponses-randompkmn - Get a random Pokémon
/quickslackresponses-help - Show this help message`
  });
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();

