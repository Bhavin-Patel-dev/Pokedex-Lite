import { Inter, Press_Start_2P } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pokedex Lite",
  description:
    "A fast, minimal Pokédex to browse, search, and favorite your Pokémon - built with Next.js and PokéAPI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${pressStart.variable} ${inter.variable}`}>
      <body className="min-h-full font-inter">{children}</body>
    </html>
  );
}
