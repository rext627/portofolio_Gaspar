"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "bot"; text: string };

export default function ChatPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: "Hi! Kamu bisa tanya tentang skill, project, atau kontak saya.\nCoba: “Skill kamu apa?”",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  if (!open) return null;

  function renderText(text: string) {
    // 1) escape HTML (anti XSS)
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // 2) linkify absolute + relative links
    const linkified = escaped
      // absolute urls
      .replace(
        /(https?:\/\/[^\s<]+)/g,
        '<a class="underline text-white/90 hover:text-white" href="$1" target="_blank" rel="noreferrer">$1</a>'
      )
      // relative /projects/...
      .replace(
        /(^|\s)(\/projects\/[a-z0-9-]+)/gi,
        '$1<a class="underline text-white/90 hover:text-white" href="$2">$2</a>'
      );

    // 3) newline => <br/>
    return linkified.replace(/\n/g, "<br/>");
  }

  async function send() {
    const text = input.trim();
    if (!text) return;

    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json();
      const reply = String(data?.reply ?? "").trim();

      setMessages((m) => [
        ...m,
        { role: "bot", text: reply || "Maaf, saya belum bisa menjawab itu." },
      ]);
    } catch {
      // fallback offline
      const { answerFromKB } = await import("@/lib/chat-engine");
      const reply = answerFromKB(text);
      setMessages((m) => [...m, { role: "bot", text: reply }]);
    }
  }

  return (
    <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)]">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B1020]/80 shadow-2xl backdrop-blur">
        {/* header */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <div className="text-sm font-semibold">Ask about me ✨</div>
            <div className="text-xs text-white/60">
              online • fallback offline
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 hover:bg-white/10"
          >
            Close
          </button>
        </div>

        {/* messages */}
        <div className="max-h-[360px] overflow-y-auto px-4 py-4">
          <div className="grid gap-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={[
                  "max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                  m.role === "user"
                    ? "ml-auto border border-white/10 bg-white/10"
                    : "mr-auto border border-white/10 bg-black/20",
                ].join(" ")}
              >
                <div
                  className="text-white/90"
                  dangerouslySetInnerHTML={{ __html: renderText(m.text) }}
                />
              </div>
            ))}
            <div ref={endRef} />
          </div>
        </div>

        {/* input */}
        <div className="border-t border-white/10 p-3">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
              placeholder='Tanya: "Project untuk client?"'
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/40"
            />
            <button
              onClick={send}
              className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
            >
              Send
            </button>
          </div>

          <div className="mt-2 text-[11px] text-white/45">
            Tips: “Project untuk client?”, “Stack kamu?”, “Kontak kamu?”
          </div>
        </div>
      </div>
    </div>
  );
}
