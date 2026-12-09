import { Cormorant_Garamond, Tiro_Devanagari_Hindi, Great_Vibes } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-display" });
const deva = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--f-deva" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--f-script" });

export const metadata = { title: "Akash weds Drashti", description: "You are invited to our wedding." };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${deva.variable} ${script.variable}`}>{children}</body>
    </html>
  );
}
