import { notFound } from "next/navigation";
import PortafolioDetail from "@/components/PortafolioDetail";
import { SWRData } from "@/context/Provider";
import { apiGet, KEYS, listOf } from "@/lib/api";
import { ogImage, pageMetadata, plainText } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const items = listOf(await apiGet(KEYS.portafolios));
  return items.map((p) => ({ id: String(p.id) }));
}

async function getProyecto(id) {
  const json = await apiGet(KEYS.portafolio(id));
  return json?.data ? { json, proyecto: json.data } : null;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const res = await getProyecto(id);
  if (!res) return {};
  const { proyecto } = res;
  return pageMetadata({
    title: `${proyecto.titulo} - Portafolio`,
    description:
      plainText(proyecto.descripcion || proyecto.contenido || "") ||
      `${proyecto.titulo}: proyecto realizado por Grupo Bits.`,
    path: `/portafolio/${id}`,
    image: ogImage("portafolio", id, proyecto.titulo),
  });
}

export default async function ProyectoPage({ params }) {
  const { id } = await params;
  const res = await getProyecto(id);
  if (!res) notFound();
  return (
    <SWRData fallback={{ [KEYS.portafolio(id)]: res.json }}>
      <PortafolioDetail />
    </SWRData>
  );
}
