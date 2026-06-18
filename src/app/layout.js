import { TransitionProvider } from "./TransitionProvider";
import Header from "./components/Header";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "GSAP Route Transitions",
  description: "Simple route transitions using GSAP and the Next Transition Router package.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="https://gsap.com/favicon-32x32.png" sizes="any" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <TransitionProvider>
          <Header />
          <div className="layout-wrapper">
            {children}
          </div>
        </TransitionProvider>
      </body>
    </html>
  );
}
