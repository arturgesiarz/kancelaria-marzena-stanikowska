import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Kancelaria Radcy Prawnego Marzena Stanikowska",
  description:
    "Profesjonalna pomoc prawna – Kancelaria Radcy Prawnego Marzeny Stanikowskiej. Sprawy karne, cywilne, rodzinne i gospodarcze.",
  icons: {
    icon: "/logo-mini.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${plusJakartaSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
