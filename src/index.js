import { Telegraf, Markup } from 'telegraf';
import { config, LINKS } from './config.js';

function mainMenu() {
  return Markup.inlineKeyboard([
    [Markup.button.url('📝 Register', LINKS.register)],
    [Markup.button.url('🔐 OTP Bot', LINKS.otpBot)],
    [Markup.button.url('📢 Channel', LINKS.channel)],
    [Markup.button.url('💬 Support', LINKS.support)],
  ]);
}

async function start() {
  if (!config.botToken) {
    console.error('LINK_BOT_TOKEN not set — create @zydexlinkbot via BotFather and add token to .env');
    process.exit(1);
  }

  const bot = new Telegraf(config.botToken);

  const sendMenu = (ctx) =>
    ctx.reply(config.welcomeText, {
      parse_mode: 'Markdown',
      ...mainMenu(),
    });

  bot.start(sendMenu);
  bot.command('links', sendMenu);
  bot.command('menu', sendMenu);

  bot.hears(/^(menu|links|start)$/i, sendMenu);

  bot.catch((err, ctx) => {
    console.error('Bot error:', err.message);
    ctx.reply('Something went wrong. Try /start').catch(() => {});
  });

  await bot.launch({ dropPendingUpdates: true });
  console.log('Zydex Link Bot started (@zydexlinkbot)');

  const shutdown = (signal) => {
    try {
      bot.stop(signal);
    } catch {
      /* ignore */
    }
    setTimeout(() => process.exit(0), 1000);
  };
  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

start().catch((err) => {
  console.error('Failed to start:', err);
  process.exit(1);
});
