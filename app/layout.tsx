import type { Metadata, Viewport } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";
import "./world.css";

const font = Fredoka({ subsets: ["latin"], variable: "--font", display: "swap" });

const description =
  "Rakibul Alam: Mathematics and Computing at Georgia Tech, from Queens, NY. Incoming software engineering intern at Capital One. Hop on the Q31 and take a look around.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rakibula.vercel.app"),
  title: "Rakibul Alam — Last Bus Home",
  description,
  openGraph: { title: "Rakibul Alam — Last Bus Home", description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#8472e0" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
