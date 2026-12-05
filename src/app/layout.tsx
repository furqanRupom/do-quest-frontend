import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import QueryProviders from '@/providers/QueryProvider';
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const roboto = Roboto({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Do.Quest",
  description: "Do quest app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={roboto.className}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange>
          <SmoothScrollProvider>
            <QueryProviders>
              {children}
              <Toaster position="top-right" richColors />
            </QueryProviders>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
