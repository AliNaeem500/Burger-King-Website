import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zinger Burger | Fresh & Crispy",
  description: "Order delicious Zinger Burgers online",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}