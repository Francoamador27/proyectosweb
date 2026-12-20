"use client";
/**
 * Bitito: la mascota flotante de Grupo Bits.
 * - Entra una sola vez por sesión: cae, rebota, saluda, cierra los ojos y queda como el logo "</>".
 * - Al pasar el mouse (o con foco del teclado) vuelve a ser cara y saluda.
 * - Parpadea cada tanto.
 * - Con prefers-reduced-motion se muestra el logo quieto.
 * Las animaciones están en Bitito.css; acá sólo se cambian clases.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@/lib/router";
import "./Bitito.css";

const CLAVE_SESION = "bitito-intro-vista";
const DURACION_INTRO = 5500; // 0.5 s de espera + 5 s de animación
const MOSTRAR_GLOBO_EN = 2000; // cuando empieza a saludar
const OCULTAR_GLOBO_EN = 9000;

export default function Bitito() {
  // "espera" | "intro" | "logo"
  const [fase, setFase] = useState("espera");
  const [hola, setHola] = useState(false);
  const [blink, setBlink] = useState(false);
  const [globo, setGlobo] = useState(false);
  const [cerrado, setCerrado] = useState(false);
  const reducido = useRef(false);
  const timerSalida = useRef(null);

  // Decide al montar si corre la entrada o arranca como logo
  useEffect(() => {
    reducido.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let yaVista = false;
    try {
      yaVista = sessionStorage.getItem(CLAVE_SESION) === "1";
      sessionStorage.setItem(CLAVE_SESION, "1");
    } catch {
      // sessionStorage bloqueado (modo privado estricto): se muestra la entrada igual
    }

    if (reducido.current || yaVista) {
      setFase("logo");
      if (!yaVista) {
        const t1 = setTimeout(() => setGlobo(true), 800);
        const t2 = setTimeout(() => setGlobo(false), OCULTAR_GLOBO_EN);
        return () => { clearTimeout(t1); clearTimeout(t2); };
      }
      return;
    }

    setFase("intro");
    const tFin = setTimeout(() => setFase("logo"), DURACION_INTRO);
    const tGlobo = setTimeout(() => setGlobo(true), MOSTRAR_GLOBO_EN);
    const tOcultar = setTimeout(() => setGlobo(false), OCULTAR_GLOBO_EN);
    return () => { clearTimeout(tFin); clearTimeout(tGlobo); clearTimeout(tOcultar); };
  }, []);

  // Parpadeo cada 4 a 8 segundos (sólo después de la entrada)
  useEffect(() => {
    if (fase !== "logo" || reducido.current) return;
    let t;
    const programar = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 220);
        programar();
      }, 4000 + Math.random() * 4000);
    };
    programar();
    return () => clearTimeout(t);
  }, [fase]);

  const entrar = useCallback(() => {
    if (fase !== "logo") return;
    clearTimeout(timerSalida.current);
    if (!reducido.current) setHola(true);
    if (!cerrado) setGlobo(true);
  }, [fase, cerrado]);

  const salir = useCallback(() => {
    clearTimeout(timerSalida.current);
    timerSalida.current = setTimeout(() => {
      setHola(false);
      setGlobo(false);
    }, 700);
  }, []);

  useEffect(() => () => clearTimeout(timerSalida.current), []);

  const clases = [
    // pegado al borde derecho, a mitad de la pantalla (lejos del botón de WhatsApp)
    "bt-root fixed top-1/2 right-0 z-40 flex -translate-y-1/2 flex-col items-end gap-1",
    fase === "espera" && "bt-espera",
    fase === "intro" && "bt-intro",
    hola && "bt-hola",
    blink && "bt-blink",
  ].filter(Boolean).join(" ");

  const globoVisible = globo && !cerrado;

  return (
    <div className={clases} onMouseEnter={entrar} onMouseLeave={salir}>
      <div
        role="status"
        inert={!globoVisible}
        aria-hidden={!globoVisible}
        className={`bt-globo relative mr-3 max-w-[16rem] rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 pr-8 shadow-lg ${globoVisible ? "bt-globo-visible" : ""}`}
      >
        <p className="text-sm font-semibold text-[#1D2448]">¡Hola! 👋</p>
        <p className="mt-1 text-[13px] leading-snug text-[#6B7280]">
          Si estás buscando a los mejores profesionales, llegaste al lugar indicado.
        </p>
        <Link to="/portafolio" className="mt-2 inline-block text-[13px] font-semibold text-[#0E7490] hover:underline">
          Mirá nuestros trabajos →
        </Link>
        <button
          type="button"
          onClick={() => { setCerrado(true); setGlobo(false); }}
          aria-label="Cerrar mensaje de Bitito"
          className="absolute right-2 top-2 rounded-full p-1 text-[#6B7280] hover:bg-gray-100 hover:text-[#1D2448]"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        {/* piquito del globo */}
        <span aria-hidden="true" className="absolute -bottom-[7px] right-9 h-3 w-3 rotate-45 border-b border-r border-[#E5E7EB] bg-white" />
      </div>

      <button
        type="button"
        onFocus={entrar}
        onBlur={salir}
        onClick={() => { setCerrado(false); setGlobo((v) => !v); }}
        aria-label="Bitito, la mascota de Grupo Bits: saludo"
        className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
      >
        <BititoSvg />
      </button>
    </div>
  );
}

function BititoSvg() {
  return (
    <svg
      className="bt-svg block h-[72px] w-[100px] drop-shadow-md"
      viewBox="-4 40 208 150"
      style={{ overflow: "visible" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="bt-body" x1="0.3" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#7AD3D6" /><stop offset="0.55" stopColor="#55BEC3" /><stop offset="1" stopColor="#3FA7AD" />
        </linearGradient>
        <linearGradient id="bt-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A9DA3" /><stop offset="1" stopColor="#2C858B" />
        </linearGradient>
        <radialGradient id="bt-shine" cx="0.42" cy="0.28" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="bt-drop"><g className="bt-tilt">
        <g className="bt-arm">
          <path d="M156,152 L184,118" stroke="#3FA7AD" strokeWidth="13" strokeLinecap="round" />
          <circle cx="186" cy="114" r="10" fill="#55BEC3" />
        </g>
        <path d="M133.22,81.79 L158.64,127.55 A38,38 0 0 1 125.42,184.00 L74.58,184.00 A38,38 0 0 1 41.36,127.55 L66.78,81.79 A38,38 0 0 1 133.22,81.79 Z" fill="url(#bt-edge)" />
        <path d="M133.22,73.79 L158.64,119.55 A38,38 0 0 1 125.42,176.00 L74.58,176.00 A38,38 0 0 1 41.36,119.55 L66.78,73.79 A38,38 0 0 1 133.22,73.79 Z" fill="url(#bt-body)" />
        <path d="M133.22,73.79 L158.64,119.55 A38,38 0 0 1 125.42,176.00 L74.58,176.00 A38,38 0 0 1 41.36,119.55 L66.78,73.79 A38,38 0 0 1 133.22,73.79 Z" fill="url(#bt-shine)" />
        <ellipse className="bt-blush" cx="50" cy="146" rx="10" ry="6" fill="#FF8FA3" />
        <ellipse className="bt-blush" cx="150" cy="146" rx="10" ry="6" fill="#FF8FA3" />
        <g className="bt-eye"><ellipse cx="67" cy="126" rx="10" ry="13" fill="#1D2448" /><circle cx="70.5" cy="121" r="3.6" fill="#fff" /></g>
        <g className="bt-eye"><ellipse cx="133" cy="126" rx="10" ry="13" fill="#1D2448" /><circle cx="136.5" cy="121" r="3.6" fill="#fff" /></g>
        <path className="bt-mouth" d="M91,147 Q100,157 109,147" fill="none" stroke="#1D2448" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
          <g className="bt-chevl">
            <path className="bt-hi" d="M76,112 L58,128 L76,144" stroke="#fff" transform="translate(0,2.5)" />
            <path d="M76,112 L58,128 L76,144" />
          </g>
          <g className="bt-chevr">
            <path className="bt-hi" d="M124,112 L142,128 L124,144" stroke="#fff" transform="translate(0,2.5)" />
            <path d="M124,112 L142,128 L124,144" />
          </g>
          <g className="bt-hi"><path className="bt-slash" d="M108,104 L92,152" stroke="#fff" transform="translate(0,2.5)" /></g>
          <path className="bt-slash" d="M108,104 L92,152" stroke="#3297A0" />
        </g>
      </g></g>
    </svg>
  );
}
