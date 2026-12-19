import Inicio from "@/views/Inicio";
import { SWRData } from "@/context/Provider";
import { KEYS, prefetch } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

// Palabras clave del home (ver PLAN-SEO-KEYWORDS.md): diseño web Córdoba,
// páginas web Córdoba, agencia de diseño/desarrollo web.
export const metadata = pageMetadata({
  title: "Diseño y Desarrollo de Páginas Web en Córdoba | Grupo Bits",
  absolute: true,
  description:
    "Agencia de diseño y desarrollo web en Córdoba. Creamos páginas web a medida, tiendas online y damos mantenimiento WordPress a empresas de toda Argentina.",
  path: "/",
});

export default async function HomePage() {
  const fallback = await prefetch([KEYS.sliders, KEYS.servicios, KEYS.portafolios, KEYS.serviciosCategorias]);
  return (
    <SWRData fallback={fallback}>
      <Inicio />
    </SWRData>
  );
}
