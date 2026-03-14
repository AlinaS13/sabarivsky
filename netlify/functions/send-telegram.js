export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method Not Allowed" }),
    };
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || process.env.VITE_CHAT_ID;
  const legacyApiUrl = process.env.VITE_URI_API;
  const telegramApiUrl = botToken
    ? `https://api.telegram.org/bot${botToken}/sendMessage`
    : legacyApiUrl;

  if (!telegramApiUrl || !chatId) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Telegram env vars are missing" }),
    };
  }

  try {
    const { name, phone } = JSON.parse(event.body || "{}");

    if (!name || !phone) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Name and phone are required" }),
      };
    }

    const text = [
      "<b>Заявка з сайту!</b>",
      `<b>Ім'я:</b> ${name}`,
      `<b>Телефон:</b> ${phone}`,
    ].join("\n");

    const telegramResponse = await fetch(telegramApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        parse_mode: "HTML",
        text,
      }),
    });

    const data = await telegramResponse.json();

    if (!telegramResponse.ok || !data.ok) {
      return {
        statusCode: 502,
        body: JSON.stringify({
          message: data.description || "Telegram request failed",
        }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: error.message || "Unexpected error" }),
    };
  }
}
