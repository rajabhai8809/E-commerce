import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessonWrapper from "@/components/SessonWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LOUIS VUITTON",
  description: "Louis Vuitton Clone Website",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SessonWrapper>
        {children}
        </SessonWrapper>
        </body>
    </html>
  );
}
