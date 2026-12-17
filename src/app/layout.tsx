import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { WhatsAppLink } from "@/components/reference/ContactLinks";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = { themeColor: "#0049ff" };

export const metadata: Metadata = {
  title: "TAGTOG | Everything in Flow. Everyone in Sync.",
  description:
    "TAGTOG connects EMS, PMS, CRM, and IAM into one connected event operations ecosystem for clearer information, traceability, access, and growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-gray-900 font-sans antialiased">
        {children}
        <WhatsAppLink floating />
      </body>
    </html>
  );
}
