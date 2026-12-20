import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060A1E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.auditafacil.ai"
  ),
  title: "AuditaFácil.AI | Saiba como está cada loja, sem precisar estar lá",
  description:
    "Checklists com foto e GPS, app 100% offline, alertas críticos no WhatsApp, planos de ação 5W2H e Audy, o copiloto de IA, para restaurantes, supermercados, clínicas e redes.",
  openGraph: {
    title: "AuditaFácil.AI — O dono ausente. O olhar sempre presente.",
    description:
      "Auditoria digital operacional com foto, geofencing, alertas críticos no WhatsApp e usuários ilimitados em todos os planos.",
    type: "website",
    locale: "pt_BR",
    siteName: "AuditaFácil.AI",
    images: [
      {
        url: "/assets/portal-dashboard.webp",
        width: 1440,
        height: 900,
        alt: "Dashboard Executivo — AuditaFácil.AI",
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
    <html lang="pt-BR" className={jakarta.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[#060A1E] text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
