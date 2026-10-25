
import type { Metadata } from "next";
import "../styles/globals.css";

import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: {
    default: "PetCare | Cuidado especial para seu pet",
    template: "%s | PetCare",
  },
  description:
    "Agende serviços para seu pet com praticidade. Organize os cuidados com seu melhor amigo usando o PetCare.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

