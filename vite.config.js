import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const parseBody = async (req) => {
  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8");

  return raw ? JSON.parse(raw) : {};
};

const createTelegramPayload = ({ name, phone }, chatId) => ({
  chat_id: chatId,
  parse_mode: "HTML",
  text: [
    "<b>Заявка з сайту!</b>",
    `<b>Ім'я:</b> ${name}`,
    `<b>Телефон:</b> ${phone}`,
  ].join("\n"),
});

const telegramDevPlugin = (env) => ({
  name: "telegram-dev-endpoint",
  configureServer(server) {
    server.middlewares.use("/.netlify/functions/send-telegram", async (req, res) => {
      if (req.method !== "POST") {
        res.statusCode = 405;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ message: "Method Not Allowed" }));
        return;
      }

      const botToken = env.TELEGRAM_BOT_TOKEN;
      const chatId = env.TELEGRAM_CHAT_ID || env.VITE_CHAT_ID;
      const legacyApiUrl = env.VITE_URI_API;
      const telegramApiUrl = botToken
        ? `https://api.telegram.org/bot${botToken}/sendMessage`
        : legacyApiUrl;

      if (!telegramApiUrl || !chatId) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ message: "Telegram env vars are missing" }));
        return;
      }

      try {
        const { name, phone } = await parseBody(req);

        if (!name || !phone) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ message: "Name and phone are required" }));
          return;
        }

        const telegramResponse = await fetch(telegramApiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(createTelegramPayload({ name, phone }, chatId)),
        });

        const data = await telegramResponse.json();

        res.statusCode = telegramResponse.ok && data.ok ? 200 : 502;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(telegramResponse.ok && data.ok ? { ok: true } : data));
      } catch (error) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            message: error.message || "Unexpected error",
          })
        );
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: "/sabarivsky/",
    plugins: [react(), telegramDevPlugin(env)],
    assetsInclude: ["**/*.m4v", "**/*.mp4"],
  };
});
