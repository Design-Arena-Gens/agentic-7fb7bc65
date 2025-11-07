import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Nav from "./(site)/nav";

export const metadata: Metadata = {
  title: {
    default: "Full?Stack Developer Portfolio",
    template: "%s ? Full?Stack Developer",
  },
  description: "Modern, stylish portfolio for a full?stack developer.",
  openGraph: {
    title: "Full?Stack Developer Portfolio",
    description: "Modern, stylish portfolio for a full?stack developer.",
    url: "https://agentic-7fb7bc65.vercel.app",
    siteName: "Full?Stack Portfolio",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "Portfolio" }
    ],
    locale: "en_US",
    type: "website",
  },
  metadataBase: new URL("https://agentic-7fb7bc65.vercel.app"),
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Nav />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
