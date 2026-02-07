import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAGA – Próximamente",
  description:
    "ZAGA se encuentra en etapa de desarrollo. Muy pronto estaremos operativos.",
  openGraph: {
    title: "ZAGA – Próximamente",
    description:
      "ZAGA se encuentra en etapa de desarrollo. Muy pronto estaremos operativos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
