import ComoComprar from "@/components/ComoComprar";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cómo trabajamos | Grupo Bits",
  absolute: true,
  description: "Así es el proceso para contratar nuestros servicios, paso a paso.",
  path: "/como-comprar",
  // Contenido heredado de otra plantilla (no corresponde al negocio): fuera de Google
  noindex: true,
});

export default function Page() {
  return <ComoComprar />;
}
