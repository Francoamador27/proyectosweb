import Portafolio from "@/components/Portafolio";
import { SWRData } from "@/context/Provider";
import { KEYS, prefetch } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portafolio",
  description: "Descubrí nuestros proyectos y casos de éxito en desarrollo web, sistemas y marketing digital.",
  path: "/portafolio",
});

export default async function PortafolioPage() {
  const fallback = await prefetch([KEYS.portafolios]);
  return (
    <SWRData fallback={fallback}>
      <Portafolio />
    </SWRData>
  );
}
