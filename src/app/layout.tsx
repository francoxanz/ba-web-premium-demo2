import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BA Arquitectos & Desarrolladores | Yerba Buena, Tucumán",
  description:
    "Estudio de arquitectura y desarrollos inmobiliarios en Yerba Buena, Tucumán. Diseñamos, proyectamos y construimos espacios pensados para perdurar.",
  openGraph: {
    title: "BA Arquitectos & Desarrolladores",
    description:
      "Arquitectura moderna, desarrollos inmobiliarios y acompañamiento integral desde la idea hasta la entrega.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
