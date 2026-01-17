import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google"; // Import fonts
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
});

const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali"],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: "এলিট ইমেজ কনভার্টার প্রো",
  description: "High quality image conversion tool",
};

import Providers from "@/components/Providers";
import { Toaster } from 'sonner';

import GlobalLayout from "@/components/GlobalLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${hind.variable} min-h-screen text-slate-800 dark:text-slate-100 flex flex-col overflow-x-hidden transition-colors duration-300 font-sans`}
      >
        <Providers>
          <GlobalLayout>
            {children}
          </GlobalLayout>
          <Toaster position="top-center" richColors />
        </Providers>
      </body>
    </html>
  );
}
