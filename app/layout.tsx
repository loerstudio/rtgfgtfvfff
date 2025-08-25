import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel } from "next/font/google";
import "./globals.css";
import ClientCursor from "./components/ClientCursor";
import { AuthProvider } from "@/lib/auth-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Copyscale – Luxury AI Copywriting for Socials & SEO",
  description:
    "Copyscale helps agencies, businesses and freelancers generate premium social bios, SEO and ad copy with Rolls‑Royce level polish.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} antialiased bg-gradient-to-b from-[#2f2921] to-[#19171b] text-neutral-100 min-h-screen cursor-none`}
      >
        <AuthProvider>
          <ClientCursor />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
