import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SALVI | Transporte de Personal Seguro y Puntual",
  description:
    "SALVI conecta a tu equipo con su destino todos los días. Transporte de personal confiable, cómodo y eficiente para empresas en Monterrey y norte de México. Solicita tu cotización.",
  keywords: [
    "transporte de personal",
    "transporte corporativo",
    "shuttle empresarial",
    "transporte Monterrey",
    "parques industriales",
    "transporte empleados",
    "SALVI",
  ],
  authors: [{ name: "SALVI Transporte" }],
  openGraph: {
    title: "SALVI | Transporte de Personal Seguro y Puntual",
    description:
      "Transporte de personal confiable para tu empresa. Cotiza ahora y lleva a tu equipo con puntualidad y seguridad.",
    type: "website",
    locale: "es_MX",
    siteName: "SALVI Transporte de Personal",
  },
  twitter: {
    card: "summary_large_image",
    title: "SALVI | Transporte de Personal",
    description: "Transporte de personal seguro y puntual para tu empresa en Monterrey.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SALVI Transporte de Personal",
  description:
    "Servicio de transporte de personal corporativo seguro y puntual para empresas en Monterrey y zona norte de México.",
  "@id": "https://salvi.com.mx",
  url: "https://salvi.com.mx",
  telephone: "+52-81-0000-0000",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Monterrey",
    addressRegion: "Nuevo León",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.6866,
    longitude: -100.3161,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "06:00",
    closes: "22:00",
  },
  sameAs: [
    "https://www.facebook.com/salvitransporte",
    "https://www.linkedin.com/company/salvi-transporte",
  ],
  serviceType: [
    "Transporte de personal corporativo",
    "Shuttle empresarial",
    "Transporte a parques industriales",
    "Transporte especial",
  ],
  areaServed: {
    "@type": "State",
    name: "Nuevo León",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
