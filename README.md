# Zydex Link Bot

Simple Telegram bot that shows quick links to Zydex services.

## Links menu

- Register → [zydex.me/portal](https://zydex.me/portal)
- OTP Bot → [@zydexotpbot](https://t.me/zydexotpbot)
- Channel → [zydex_services](https://t.me/+qN1BmoNuCxs3YWFl)
- Support → [@zydex_p1](https://t.me/zydex_p1)

## Setup

1. Create `@zydexlinkbot` via [@BotFather](https://t.me/BotFather)
2. Set `LINK_BOT_TOKEN` in `.env` or `zydexweb/backend/.env`
3. `npm install && npm start`

## Systemd

```bash
cp scripts/zydexlinkbot.service /etc/systemd/system/
systemctl enable --now zydexlinkbot.service
```
