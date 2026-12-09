import Precios from "@/components/Precios";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Precios | Grupo Bits",
  absolute: true,
  description: "Conocé los planes y precios de nuestros servicios de desarrollo web y marketing digital.",
  path: "/precios",
  // Contenido heredado de otra plantilla (no corresponde al negocio): fuera de Google
  noindex: true,
});

export default function Page() {
  return <Precios />;
}
