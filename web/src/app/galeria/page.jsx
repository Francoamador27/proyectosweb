import Ejemplos from "@/components/Ejemplos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Galería | Grupo Bits",
  absolute: true,
  description: "Galería de imágenes y trabajos realizados por Grupo Bits.",
  path: "/galeria",
  // Contenido heredado de otra plantilla (no corresponde al negocio): fuera de Google
  noindex: true,
});

export default function Page() {
  return <Ejemplos />;
}
