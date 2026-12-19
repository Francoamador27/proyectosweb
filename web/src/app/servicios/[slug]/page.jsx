import { notFound } from "next/navigation";
import ServicioDetails from "@/components/ServicioDetails";
import { SWRData } from "@/context/Provider";
import { apiGet, KEYS, listOf } from "@/lib/api";
import { ogImage, pageMetadata, plainText } from "@/lib/seo";
import { esServicioNuevo, servicioConLocal, SLUGS_SERVICIOS_NUEVOS } from "@/content/serviciosLocales";

// Export estático: solo existen los slugs generados en el build
export const dynamicParams = false;

export async function generateStaticParams() {
  const servicios = listOf(await apiGet(KEYS.servicios));
  const slugs = new Set([...servicios.filter((s) => s.slug).map((s) => s.slug), ...SLUGS_SERVICIOS_NUEVOS]);
  return [...slugs].map((slug) => ({ slug }));
}

// Servicio de la API con el contenido SEO del código aplicado (los nuevos existen solo en código)
async function getServicio(slug) {
  const json = esServicioNuevo(slug) ? null : await apiGet(KEYS.servicio(slug));
  const servicio = servicioConLocal(slug, json ? json.data ?? json : null);
  return servicio ? { json, servicio } : null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const res = await getServicio(slug);
  if (!res) return {};
  const { servicio } = res;
  const title = servicio.title ?? servicio.titulo;
  return pageMetadata({
    title,
    description:
      plainText(servicio.description ?? servicio.descripcion ?? "") || "Soluciones tecnológicas especializadas",
    path: `/servicios/${slug}`,
    image: ogImage("servicios", slug, title),
    keywords: Array.isArray(servicio.tags) && servicio.tags.length ? servicio.tags : undefined,
  });
}

export default async function ServicioPage({ params }) {
  const { slug } = await params;
  const res = await getServicio(slug);
  if (!res) notFound();
  return (
    <SWRData fallback={res.json ? { [KEYS.servicio(slug)]: res.json } : {}}>
      <ServicioDetails />
    </SWRData>
  );
}
