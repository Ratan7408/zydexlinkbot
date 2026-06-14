import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '../..');

dotenv.config({ path: path.join(root, 'zydexweb/backend/.env') });
dotenv.config({ path: path.join(root, 'zydexlinkbot/.env') });

export const LINKS = {
  register: process.env.LINK_REGISTER_URL || 'https://zydex.me/portal',
  otpBot: process.env.LINK_OTP_BOT_URL || 'https://t.me/zydexotpbot',
  channel: process.env.LINK_CHANNEL_URL || 'https://t.me/+qN1BmoNuCxs3YWFl',
  support: process.env.LINK_SUPPORT_URL || 'https://t.me/zydex_p1',
};

export const config = {
  botToken: (process.env.LINK_BOT_TOKEN || '').trim(),
  welcomeText:
    process.env.LINK_BOT_WELCOME ||
    '👋 Welcome to *Zydex*!\n\nTap a button below to open our services:',
};
