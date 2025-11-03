import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import '@/styles/globals.css';
import styles from '@/styles/LayoutComponents.module.scss'
import { PageHeader } from "@/components/LayoutComponents/PageHeader";
import { PageFooter } from "@/components/LayoutComponents/PageFooter";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ília test - Star Wars planets",
  description: "Created by Débora Rocha",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${styles.body} ${orbitron.className} ${inter.className}`}>
        <PageHeader/>
        <main id="main-content">
          {children}
        </main>
        <PageFooter/>
      </body>
    </html>
  );
}
