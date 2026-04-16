import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PresentationProvider } from "@/components/presentation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dubai Mall | Where Worlds Converge",
  description:
    "The ultimate destination for retail, luxury, dining, and entertainment. Experience the extraordinary at Dubai Mall.",
  keywords: [
    "Dubai Mall",
    "shopping",
    "luxury",
    "retail",
    "entertainment",
    "dining",
    "events",
  ],
  openGraph: {
    title: "Dubai Mall | Where Worlds Converge",
    description:
      "The ultimate destination for retail, luxury, dining, and entertainment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="antialiased grain">
        <PresentationProvider>{children}</PresentationProvider>
      </body>
    </html>
  );
}
