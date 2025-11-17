import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LinguaAI - Impara le lingue con l'AI",
  description: "Pratica conversazioni in lingua straniera con un tutor AI intelligente",
  keywords: ["apprendimento lingue", "AI", "conversazione", "pratica linguistica"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
