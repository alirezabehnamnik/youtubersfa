import Link from "next/link";
import { Inter, Vazirmatn } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const vazirmatn = Vazirmatn({ variable: "--font-vazirmatn", subsets: ["arabic"] });

export const metadata = {
  title: "Not Found | YoutubersFa",
  description: "The page you're looking for doesn't exist.",
};

// Only reached when the URL's locale segment itself is invalid (e.g.
// /xx/whatever) — a 404 for an unmatched path *within* a valid locale
// (/fa/whatever) is handled by the themed src/app/[locale]/not-found.tsx
// instead, which is nested under the app's normal layout/theme. This page
// can't use next-themes (it bypasses [locale]/layout.tsx entirely), so it
// only follows the OS color scheme, not a saved theme preference — an
// acceptable gap for a rarely-hit fallback.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${vazirmatn.variable}`}>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          textAlign: "center",
          fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <p style={{ fontSize: "0.875rem", fontWeight: 500, opacity: 0.6 }}>404</p>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 600 }}>Page not found</h1>
        <p style={{ opacity: 0.7 }} dir="rtl" lang="fa">
          صفحه‌ای که دنبال آن هستید وجود ندارد.
        </p>
        <Link href="/fa" style={{ textDecoration: "underline" }}>
          فارسی
        </Link>{" "}
        ·{" "}
        <Link href="/en" style={{ textDecoration: "underline" }}>
          English
        </Link>
      </body>
    </html>
  );
}
