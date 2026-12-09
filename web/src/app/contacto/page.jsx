import Contacto from "@/components/Contacto";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Grupo Bits | Contacto",
  absolute: true,
  description: "Contactate con Grupo Bits para conocer nuestras soluciones tecnológicas. Te ayudamos a digitalizar tu empresa.",
  path: "/contacto",
});

export default function Page() {
  return <Contacto asPage />;
}
