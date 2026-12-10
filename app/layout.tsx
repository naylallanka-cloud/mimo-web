import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mimo | Ropa de invierno para grandes y peques",
  description:
    "Conocé Mimo: una tienda de ropa de invierno para grandes y peques. Explorá nuestras categorías y consultá por la próxima colección.",
  applicationName: "Mimo",
  openGraph: {
    title: "Mimo | Ropa de invierno",
    description: "Prendas de invierno para acompañar los días de grandes y peques.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}