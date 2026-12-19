"use client";
import FeatureSection from "../components/FeatureSection";
import NegocioLocalGoogle from "../components/NegocioLocalGoogle";
import DisenoWebCordoba from "../components/DisenoWebCordoba";
import ComoTrabajamos from "../components/Items";
import ServiciosFront from "../components/ServiciosFront";
import Productos from "../components/Productos";
import PortafolioCarrusel from "../components/PortafolioCarrusel";
import DestinosCarrusel from "../components/DestinosCarrusel";
import Contacto from "../components/Contacto";

/**
 * Home. Todas las secciones se renderizan en el HTML estático (SEO);
 * los metadatos se definen en app/page.jsx.
 */
export default function Inicio() {
  return (
    <>
      <FeatureSection />
      <NegocioLocalGoogle />
      <DisenoWebCordoba />
      <ComoTrabajamos />
      <ServiciosFront />
      <Productos />
      <PortafolioCarrusel />
      <DestinosCarrusel />
      <Contacto />
    </>
  );
}
