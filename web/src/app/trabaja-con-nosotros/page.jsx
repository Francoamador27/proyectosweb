import TrabajaConNosotros from "@/components/TrabajaConNosotros";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Grupo Bits | Trabajá con nosotros",
  absolute: true,
  description:
    "Enviá tu CV y unite al equipo de Grupo Bits. Buscamos profesionales talentosos para impulsar la transformación digital.",
  path: "/trabaja-con-nosotros",
});

export default function Page() {
  return <TrabajaConNosotros />;
}
