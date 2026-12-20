import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A1638",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.auditafacil.ai"
  ),
  title: "AuditaFácil.AI | Saiba como está cada loja, sem precisar estar lá",
  description:
    "Checklists com foto e GPS, alertas críticos no WhatsApp e planos de ação para todas as suas unidades. Para restaurantes, supermercados, franquias e redes. Solicite uma demonstração grátis.",
  icons: {
    icon: [
      { url: "./favicon.ico" },
      { url: "./favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "./apple-touch-icon.png",
  },
  openGraph: {
    title: "AuditaFácil.AI | O dono ausente, o olhar sempre presente",
    description:
      "Do checklist à tomada de decisão, em um só lugar. Solicite uma demonstração grátis.",
    type: "website",
    locale: "pt_BR",
    siteName: "AuditaFácil.AI",
    images: [
      {
        url: "/assets/portal-dashboard.webp",
        width: 1440,
        height: 900,
        alt: "Painel do AuditaFácil.AI",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${jakarta.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
