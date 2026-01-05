"use client";

import { useEffect, useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // honeypot (anti bot)
  const [company, setCompany] = useState("");

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorText, setErrorText] = useState("");

  // auto clear success message
  useEffect(() => {
    if (status !== "success") return;
    const t = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(t);
  }, [status]);

  function isEmail(s: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  }

  async function submit() {
    setErrorText("");

    // client validation (simple)
    const n = name.trim();
    const e = email.trim();
    const m = message.trim();

    if (!n || !e || !m) {
      setStatus("error");
      setErrorText("Nama, email, dan pesan wajib diisi.");
      return;
    }
    if (!isEmail(e)) {
      setStatus("error");
      setErrorText("Format email tidak valid.");
      return;
    }
    if (m.length < 5) {
      setStatus("error");
      setErrorText("Pesan terlalu pendek.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: n,
          email: e,
          message: m,
          company, // honeypot
        }),
      });

      const raw = await res.text();
      let data: any = null;

      try {
        data = JSON.parse(raw);
      } catch {
        data = { error: "Response bukan JSON", raw };
      }

      if (!res.ok) {
        setStatus("error");
        setErrorText(
          `${res.status} - ${data?.error || "Gagal mengirim pesan."}`
        );
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setCompany("");
    } catch (e: any) {
      setStatus("error");
      setErrorText(e?.message || "Network error.");
    }
  }

  const disabled = status === "loading";

  return (
    <section className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
      <h2 className="text-xl font-bold">Contact</h2>
      <p className="mt-1 text-sm text-white/70">
        Kirim pesan singkat. Saya balas secepatnya.
      </p>

      {/* Honeypot anti-bot (hidden) */}
      <input
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama"
          disabled={disabled}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 disabled:opacity-60"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          disabled={disabled}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 disabled:opacity-60"
        />
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Pesan kamu… (contoh: butuh dashboard admin, deadline 2 minggu)"
        rows={5}
        disabled={disabled}
        className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 disabled:opacity-60"
      />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={submit}
          disabled={disabled}
          className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-90 disabled:opacity-60"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <span className="text-sm text-white/70">✅ Pesan terkirim.</span>
        )}
        {status === "error" && (
          <span className="text-sm text-red-300">❌ {errorText}</span>
        )}
      </div>

      {/* Quick contact buttons */}
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <a
          href="mailto:gaspar.ferdiansyah@gmail.com"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-white/80 hover:bg-white/10"
        >
          Email langsung
        </a>
        <a
          href="https://wa.me/6282175280763"
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-white/80 hover:bg-white/10"
          title="Ganti 6282175280763 ke nomor WA kamu"
        >
          WhatsApp
        </a>
      </div>

      <div className="mt-2 text-[11px] text-white/45">
        Catatan: jangan taruh data sensitif. Ini form untuk permintaan
        project/kerja sama.
      </div>
    </section>
  );
}
