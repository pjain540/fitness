import type { Metadata } from "next";
import { Outfit, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "IRONCORE Gym | Pan-India Multi-Branch Strength & Conditioning Gyms",
  description:
    "India's premier multi-branch gym chain across Mumbai, Bengaluru, New Delhi, Kolkata, Hyderabad, Pune, Chennai, and Jaipur. One All-India Gym Pass.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#09090B] text-[#F4EFE6] font-sans selection:bg-[#FF5A1F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
