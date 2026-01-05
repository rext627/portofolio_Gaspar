import OpenAI from "openai";
import { NextResponse } from "next/server";
import { kb } from "@/components/ai/chat-data";
import { recommendForChat } from "@/lib/chat-engine";

export const runtime = "nodejs";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Cost/Safety guard keywords
const blocked = ["password", "crack", "hack", "carding"];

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

    // ✅ Guard harus DI DALAM POST (setelah message ada)
    const lower = message.toLowerCase();
    if (blocked.some((w) => lower.includes(w))) {
      return NextResponse.json({
        reply:
          "Maaf, saya tidak bisa membantu untuk topik itu. Kamu bisa tanya tentang portofolio saya ya.",
      });
    }

    // ✅ Shortcut: rekomendasi project tanpa OpenAI (hemat cost)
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
      max_tokens: 180, // ✅ lebih hemat dari 250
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
