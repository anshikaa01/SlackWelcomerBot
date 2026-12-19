import {App} from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
 signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
// This will match any message that contains "tiramisu"
app.message('tiramisu', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Tiramisu is THE best!:yum:`);
  }
}); 
// The cozy command sends someone a warm hug. You can use it like this: /cozy @username
app.command('/cozy', async ({ command, ack, say }) => {
  // Acknowledge command request
  await ack();

  await say(`${command.text} You received a warm hug from <@${command.user_id}>! :people_hugging::white_heart:`);
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Heya <@${event.user}>, Welcome to the channel! :sparkles:`)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your Slack bot is running!');
})();