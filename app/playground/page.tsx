import RecommendWidget from "@/components/ai/RecommendWidget";

export const metadata = {
  title: "AI Playground | Gaspar Ferdiansyah",
};

export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight">AI Playground</h1>
      <p className="mt-2 text-white/70">
        Demo fitur AI: project recommender + chat assistant.
      </p>

      <div className="mt-8">
        <RecommendWidget />
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-lg font-semibold">Contoh pertanyaan untuk Chat</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/70">
          <li>“Project yang cocok untuk client?”</li>
          <li>“Skill kamu apa?”</li>
          <li>“Kamu biasa bikin dashboard seperti apa?”</li>
          <li>“Kontak kamu?”</li>
        </ul>
        <p className="mt-4 text-xs text-white/50">
          Klik tombol “Ask about me ✨” di kanan bawah untuk mencoba chat.
        </p>
      </div>
    </main>
  );
}
