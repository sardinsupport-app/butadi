import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ButadiProvider } from "@/context/ButadiContext";
import { Navbar } from "@/components/Navbar";
import { AppFooter } from "@/components/AppFooter";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { DinasAuthGate } from "@/components/DinasAuthGate";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BUTADI - Buku Tamu Digital Dinas Pendidikan & Kebudayaan Kota Kendari",
  description:
    "Sistem E-Receptionist, Buku Tamu Digital QR Code, Dashboard Eksekutif Kepala Dinas, dan Survei Kepuasan Masyarakat (SKM) Real-Time Dinas Pendidikan dan Kebudayaan Kota Kendari.",
  icons: {
    icon: "/logo-kendari.png",
    shortcut: "/logo-kendari.png",
    apple: "/logo-kendari.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <ButadiProvider>
          <WelcomeScreen />
          <Navbar />
          <main className="flex-1">
            <DinasAuthGate>{children}</DinasAuthGate>
          </main>
          <AppFooter />
        </ButadiProvider>
      </body>
    </html>
  );
}
