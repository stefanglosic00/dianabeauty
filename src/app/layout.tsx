import type { Metadata } from "next";
import { Italiana, Manrope } from "next/font/google";
import "./globals.css";

const italiana = Italiana({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italiana",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Diana Beauty Salon | Eleganță și Răsfăț",
  description: "Salon de înfrumusețare premium. Coafor, cosmetică, manichiură și estetică facială într-o atmosferă de lux.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className={`${italiana.variable} ${manrope.variable} antialiased bg-diana-light text-diana-dark`}>
        {/* Promo Bar */}
        <div className="promo-bar">
          <div className="promo-desktop">
            <span>Concept demo • Conținut orientativ • Dezvoltat de sky.ro • <a href="mailto:dan.trifan@sky.ro">dan.trifan@sky.ro</a> • <a href="tel:+40720088880">+4 0720 088 880</a></span>
            <a className="btn btn-promo" href="https://wa.me/40720088880">WhatsApp</a>
          </div>
          <div className="promo-mobile">
            <div className="promo-left">Concept demo</div>
            <div className="promo-center">Dezvoltat de sky.ro</div>
            <div className="promo-right"><a href="tel:+40720088880">+4 0720 088 880</a></div>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}