import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

function isEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function GET() {
  // jangan pernah crash build kalau env belum ada
  return NextResponse.json({
    ok: true,
    route: "/api/contact",
    hasResendKey: Boolean(process.env.RESEND_API_KEY),
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // honeypot (kalau kamu pakai)
    const company = String(body?.company ?? "").trim();
    if (company) return NextResponse.json({ ok: true });

    const name = String(body?.name ?? "")
      .trim()
      .slice(0, 80);
    const email = String(body?.email ?? "")
      .trim()
      .slice(0, 120);
    const message = String(body?.message ?? "")
      .trim()
      .slice(0, 2000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Field tidak lengkap" },
        { status: 400 }
      );
    }
    if (!isEmail(email)) {
      return NextResponse.json({ error: "Email tidak valid" }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        { error: "RESEND_API_KEY belum di-set" },
        { status: 500 }
      );
    }
    if (!toEmail) {
      return NextResponse.json(
        { error: "CONTACT_TO_EMAIL belum di-set" },
        { status: 500 }
      );
    }

    // ✅ inisialisasi DI SINI (bukan top-level)
    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio Contact: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("CONTACT ERROR:", err);
    return NextResponse.json(
      { error: "Failed to send email", detail: err?.message ?? String(err) },
      { status: 500 }
    );
  }
}
