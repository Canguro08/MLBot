require("dotenv").config();

const { App } = require("@slack/bolt");
const axios = require("axios");

const app = new App
({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/MLB_test", async ({ command, ack, respond }) =>
{
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({text: `The bot is probably working, with latency: ${latency}ms` });
});

app.command("/MLB_greet", async ({ ack, respond }) =>
{
  await ack();
  await respond({ text: `A thunderous welcome, ${command.user_name}! Strike thy truth like an iron hammer and yield to no man!` });
});

app.command("/MLB_insultMe", async ({ ack, respond }) =>
{
  await ack();

  try {
    const insult = await getInsult();
    await respond({ text: `Cool Luther Insult:\n${insult}` });
  } catch (err) {
    await respond({ text: "Luther ran out of insults, sorry!" });
  }
});

app.command("/MLB-help", async ({ ack, respond }) =>
{
  await ack();
  await respond(
  {
    text:
    `Available Commands:
    /MLB-test - test if it works, and tests latency
    /MLB-greet - a medieval greeting
    /MLB-insultMe - fun history facts!`
  });
});

(async () =>
{
  await app.start();
  console.log("An instance of Matin Luther has been createded and it's running!");
})();


const axios = require('axios');
const cheerio = require('cheerio');

async function getInsult() {
  try {
    // download the entire HTML of the page
    const response = await axios.get("https://ergofabulous.org/luther/");
    
    // 2. Pass the HTML to Cheerio to be able to navigate it
    const $ = cheerio.load(response.data);
    
    // finding the class larger, where the insult is located, and extracting the text
    const insultText = $('.larger').text().trim();
    
    // return the insult text
    console.log("Data extracted successfully:\n");
    console.log(insultText);
    
    return insultText;

  } catch (error) {
    console.error("Error during page retrieval:", error.message);
  }
}
