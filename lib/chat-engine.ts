import { kb } from "@/components/ai/chat-data";
import { recommendProjects } from "@/lib/recommend";

function normalize(s: string) {
  return s.toLowerCase().trim();
}

/**
 * Shortcut rekomendasi project dari chat
 * Dipakai di API route agar tidak selalu call OpenAI
 */
export function recommendForChat(userMessage: string) {
  const msg = normalize(userMessage);

  if (msg.includes("project") || msg.includes("proyek")) {
    if (msg.includes("client")) {
      return recommendProjects("Client", "Build MVP", 2);
    }
    if (msg.includes("hr")) {
      return recommendProjects("HR", "Hiring", 2);
    }
    if (msg.includes("dev") || msg.includes("developer")) {
      return recommendProjects("Dev", "Improve UI", 2);
    }
  }

  return null;
}

/**
 * Offline answer (fallback & instant reply)
 */
export function answerFromKB(userMessage: string) {
  const msg = normalize(userMessage);

  // 1. FAQ match (paling prioritas)
  for (const item of kb.faqs) {
    if (item.q.some((k) => msg.includes(normalize(k)))) {
      return item.a;
    }
  }

  // 2. Simple intents
  if (msg.includes("nama") || msg.includes("siapa")) {
    return `Saya ${kb.name}, ${kb.role}.`;
  }

  if (
    msg.includes("stack") ||
    msg.includes("skill") ||
    msg.includes("tech") ||
    msg.includes("teknologi")
  ) {
    return `Stack utama saya: ${kb.stack.join(", ")}.`;
  }

  if (msg.includes("fokus") || msg.includes("bidang")) {
    return `Fokus saya: ${kb.focus.join(", ")}.`;
  }

  if (
    msg.includes("kontak") ||
    msg.includes("email") ||
    msg.includes("wa") ||
    msg.includes("whatsapp")
  ) {
    return `Kamu bisa hubungi saya lewat:
- Email: ${kb.contact.email}
- WhatsApp: ${kb.contact.whatsapp}

Kalau mau, tulis kebutuhanmu (jenis project + deadline), nanti saya balas dengan estimasi.`;
  }

  // 3. Fallback (guidance)
  return `Saya bisa bantu jelaskan tentang:
- Skill & stack
- Project yang cocok untuk HR / Client / Developer
- Cara kerja & kontak

Coba tanya:
• "Skill kamu apa?"
• "Project yang cocok untuk client?"
• "Kontak kamu?"`;
}
