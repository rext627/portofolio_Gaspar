import OpenAI from "openai";
import { NextResponse } from "next/server";
import { kb } from "@/components/ai/chat-data";
import { recommendForChat } from "@/lib/chat-engine";

export const runtime = "nodejs";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = String(body?.message ?? "").trim();

    if (!message) {
      return NextResponse.json(
        { error: "message is required" },
        { status: 400 }
      );
    }

    if (message.length > 800) {
      return NextResponse.json({ error: "message too long" }, { status: 400 });
    }

    // ✅ Shortcut: rekomendasi project langsung (tanpa OpenAI)
    const rec = recommendForChat(message);
    if (rec && rec.length) {
      const lines = rec.map((p, i) => {
        const link = p.link ?? `/projects/${p.id}`;
        return `${i + 1}. ${p.title}\n${p.desc}\nLink: ${link}`;
      });

      return NextResponse.json({
        reply:
          "Berdasarkan kebutuhan kamu, ini project yang paling relevan:\n\n" +
          lines.join("\n\n"),
      });
    }

    // System prompt: dibatasi hanya soal portofolio
    const system = `
Kamu adalah asisten portofolio untuk ${kb.name}.
Kamu hanya boleh menjawab tentang:
- profil, skill, stack, pengalaman, project, layanan, cara kerja, kontak
Jika pertanyaan di luar itu, tolak dengan sopan dan arahkan kembali ke topik portofolio.

Jawab dalam bahasa Indonesia, singkat, jelas, dan profesional.
Jika user minta kontak, gunakan data ini:
Email: ${kb.contact.email}
WhatsApp: ${kb.contact.whatsapp}

Knowledge:
- Role: ${kb.role}
- Stack: ${kb.stack.join(", ")}
- Fokus: ${kb.focus.join(", ")}
- Highlights: ${kb.highlights.join(" | ")}
`.trim();

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.4,
      max_tokens: 250,
      messages: [
        { role: "system", content: system },
        { role: "user", content: message },
      ],
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() ||
      "Maaf, saya belum bisa menjawab itu.";

    return NextResponse.json({ reply });
  } catch (err: any) {
    return NextResponse.json(
      { error: "server_error", detail: err?.message ?? String(err) },
      { status: 500 }
    );
  }
}
