import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/ai/ChatWidget";

export const metadata = {
  title: "Gaspar Ferdiansyah | AI Portfolio",
  description: "Portfolio modern Next.js dengan AI Chat & Project Recommender.",
  metadataBase: new URL("https://YOUR-DOMAIN.com"), // ganti domain vercel kamu
  openGraph: {
    title: "Gaspar Ferdiansyah | AI Portfolio",
    description: "AI Portfolio: chat + project recommender + enterprise UI.",
    url: "https://YOUR-DOMAIN.com",
    siteName: "Gaspar Portfolio",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaspar Ferdiansyah | AI Portfolio",
    description: "AI Portfolio: chat + project recommender + enterprise UI.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-[#070A13] text-white antialiased">
        <Navbar />
        {children}
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
