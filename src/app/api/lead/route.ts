import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(req: Request) {
  try {
    const { messages, email, phone, isUpdate } = await req.json();

    if (!Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const conversation = messages
      .map((message: ChatMessage) => {
        const author = message.role === "user" ? "Klient" : "Asystent AI";

        return `${author}:\n${message.content}`;
      })
      .join("\n\n");

    const text = `
${isUpdate ? "Aktualizacja leada (klient dopisał kontakt) 🔁" : "Wpadł nowy lead 😎"}

📧 Email:
${email || "Brak"}
📱 Telefon:
${phone || "Brak"}
💬 ROZMOWA
${conversation}
`.trim();

    const response = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok || !data.ok) {
      console.error("TELEGRAM ERROR:", data);

      return NextResponse.json(
        { error: "Nie udało się wysłać wiadomości na Telegram." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("LEAD ERROR:", error);

    return NextResponse.json(
      { error: "Nie udało się zapisać leada." },
      { status: 500 },
    );
  }
}
