import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LUMIERE FRAMES | Luxury Photography & Visual Stories",
    template: "%s | LUMIERE FRAMES",
  },
  description:
    "LUMIERE FRAMES crafts timeless, editorial visual stories through professional portrait, graduation, and signature event photography in Sri Lanka.",
  keywords: [
    "Lumiere Frames",
    "Luxury Photography",
    "Portrait Photography",
    "Graduation Photography",
    "Event Photography",
    "Sri Lanka Photographer",
    "Colombo Photography Studio",
  ],
  authors: [{ name: "LUMIERE FRAMES" }],
  openGraph: {
    title: "LUMIERE FRAMES | Luxury Photography & Visual Stories",
    description: "Capturing authentic emotions and creating timeless visual memories.",
    type: "website",
    siteName: "LUMIERE FRAMES",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased bg-[#070707] text-[#f5f5f5] font-sans selection:bg-[#c5a572] selection:text-[#070707]">
        {children}
      </body>
    </html>
  );
}
