import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "TRAKEN",
  description: "Premium mobile and PC accessories",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="">
        <Providers>
          <Navbar />
          <main className="w-full ">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
