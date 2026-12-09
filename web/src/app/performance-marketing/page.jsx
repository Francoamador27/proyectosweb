import PerformanceMarketing from "@/views/PerformanceMarketing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Performance Marketing | Grupo Bits — Campañas que generan resultados",
  absolute: true,
  description:
    "Gestionamos tus campañas de Meta Ads, Google Ads y más con planificación estratégica, seguimiento en tiempo real y reportes mensuales detallados. Maximizamos tu ROI.",
  ogTitle: "Performance Marketing — Campañas que generan resultados reales",
  ogDescription:
    "Planificación, seguimiento, análisis y reportes mensuales de tus campañas publicitarias. Maximizamos tu ROI con datos reales.",
  keywords: [
    "performance marketing", "gestión de campañas", "Meta Ads", "Google Ads", "TikTok Ads",
    "marketing digital", "ROI", "ROAS", "analítica digital", "Grupo Bits", "Argentina",
  ],
  path: "/performance-marketing",
});

export default function Page() {
  return <PerformanceMarketing />;
}
