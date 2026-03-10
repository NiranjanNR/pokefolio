import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NR Niranjan — Software Engineer",
  description:
    "Portfolio of NR Niranjan — AI Engineer specializing in Computer Vision, Deep Learning & MLOps. An interactive Pokemon-style journey through my story.",
  keywords: ["AI Engineer", "Computer Vision", "Deep Learning", "MLOps", "NR Niranjan"],
  openGraph: {
    title: "NR Niranjan — AI Engineer",
    description: "An interactive Pokemon-style portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={pressStart2P.variable}>
      <body className={`${pressStart2P.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
