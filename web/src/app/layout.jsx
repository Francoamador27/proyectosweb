import "./globals.css";

import Script from "next/script";
import { Poppins, Nunito_Sans } from "next/font/google";
import { Provider } from "@/context/Provider";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import ScrollToTop from "@/components/scrolltop/ScrollTop";
import MainWrapper from "@/components/MainWrapper";
import Bitito from "@/components/bitito/Bitito";
import { getSettings, SITE_URL } from "@/lib/api";
import { buildSiteContext } from "@/lib/settings";
import { DEFAULT_DESCRIPTION, pageMetadata, SITE_NAME } from "@/lib/seo";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
// Google Analytics 4 (gtag.js)
const GA_ID = "G-WBB6X897WH";
// Google Ads (usa el mismo gtag.js que GA4)
const ADS_ID = "AW-386281090";

// Fuentes autoalojadas por Next (se descargan en el build, sin bloquear el render
// ni conectar con Google Fonts). Se exponen como variables CSS para globals.css.
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], display: "swap", variable: "--font-poppins" });
const nunito = Nunito_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-nunito" });

export async function generateMetadata() {
  // Base de todas las páginas: cada page.jsx completa su Open Graph con pageMetadata()
  const base = pageMetadata({ path: "/" });
  return {
    metadataBase: new URL(SITE_URL || "https://proyectoswebsite.com"),
    title: { default: `${SITE_NAME} | Soluciones Tecnológicas`, template: `%s | ${SITE_NAME}` },
    description: DEFAULT_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME }],
    robots: { index: true, follow: true },
    // Google Search Console
    verification: { google: "DZiGXfIytFBlEfi2j4GVmuvyfneJwq41qh4VdLR-wnk" },
    icons: {
      icon: [{ url: "/favicon.ico" }, { url: "/favicon.svg", type: "image/svg+xml" }],
      apple: "/apple-touch-icon.png",
    },
    openGraph: base.openGraph,
    twitter: base.twitter,
    other: {
      "geo.region": "AR-X",
      "geo.placename": "Córdoba",
      "geo.position": "-31.417;-64.183",
      ICBM: "-31.417, -64.183",
    },
  };
}

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#faf7f2" };

export default async function RootLayout({ children }) {
  const settings = await getSettings();
  const { company, contact, social } = buildSiteContext(settings);
  const sameAs = [social.instagram, social.facebook].filter((u) => /^https?:\/\//.test(u));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    image: SITE_URL ? `${SITE_URL}/og/default.jpg` : undefined,
    logo: SITE_URL ? `${SITE_URL}/512.png` : undefined,
    url: SITE_URL || undefined,
    "@id": SITE_URL ? `${SITE_URL}/#organizacion` : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    telephone: contact.phone || contact.whatsapp || undefined,
    email: contact.email || undefined,
    address: company.address
      ? {
          "@type": "PostalAddress",
          streetAddress: company.address,
          addressLocality: "Córdoba",
          addressRegion: "AR-X",
          addressCountry: "AR",
        }
      : undefined,
    areaServed: { "@type": "Country", name: "Argentina" },
    description:
      "Agencia de diseño y desarrollo web en Córdoba: páginas web, tiendas online, mantenimiento WordPress, posicionamiento en Google y marketing digital para negocios de toda Argentina.",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
  };

  return (
    <html lang="es" className={`${poppins.variable} ${nunito.variable}`}>
      <head>
        {/* Las imágenes del hero vienen de la API: conexión anticipada */}
        <link rel="preconnect" href={process.env.NEXT_PUBLIC_API_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-cream">
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');gtag('config','${ADS_ID}');`}
        </Script>
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
        <Provider settings={settings}>
          <ScrollToTop />
          <Header />
          <MainWrapper>{children}</MainWrapper>
          <Footer />
          <Bitito />
        </Provider>
      </body>
    </html>
  );
}
