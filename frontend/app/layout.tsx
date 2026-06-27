import "./globals.css";
import { ReactNode } from "react";
import Providers from "@/lib/providers";

export const metadata = {
  title: "Ticketing System",
  description: "Support ticket management"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Providers>
          <div className="max-w-6xl mx-auto px-4 py-6">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
