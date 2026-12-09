import QuienesSomos from "@/components/QuienesSomos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Grupo Bits | Digitalización, Marketing y Comunicación",
  absolute: true,
  description:
    "Grupo Bits: especialistas en acompañar empresas y emprendedores en su proceso de digitalización. Integramos tecnología, marketing y comunicación para un crecimiento real.",
  path: "/quienes-somos",
});

export default function Page() {
  return <QuienesSomos />;
}
