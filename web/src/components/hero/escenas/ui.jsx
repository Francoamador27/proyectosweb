/**
 * Piezas comunes de las escenas del hero animado.
 *
 * Regla de las animaciones (HeroAnimado.css): el estilo base de cada elemento
 * es su estado FINAL y la animación arranca desde el estado inicial. Así, con
 * prefers-reduced-motion (animaciones apagadas) se ve el resultado quieto.
 * Todos los tiempos (`at`) son segundos desde que empieza la escena.
 */

const t = (s) => `${s}s`;

/** Aparece en el segundo `at`. */
export function In({ at = 0, as: Tag = "div", className = "", style, children }) {
  return (
    <Tag className={`hz-in ${className}`} style={{ "--d": t(at), ...style }}>
      {children}
    </Tag>
  );
}

/** Aparece con rebote en el segundo `at`. */
export function Pop({ at = 0, as: Tag = "div", className = "", style, children }) {
  return (
    <Tag className={`hz-pop ${className}`} style={{ "--d": t(at), ...style }}>
      {children}
    </Tag>
  );
}

/** Pasa a "seleccionado" en el segundo `at` (fondo de acento y texto blanco). */
export function Sel({ at = 0, as: Tag = "span", className = "", children }) {
  return (
    <Tag className={`hz-sel ${className}`} style={{ "--d": t(at) }}>
      {children}
    </Tag>
  );
}

/**
 * Cambia de valor en cada tiempo: valores[0] hasta tiempos[0], valores[1]
 * hasta tiempos[1], etc. Ej.: <Swap valores={["0", "1"]} tiempos={[1.5]} />
 */
export function Swap({ valores, tiempos, className = "" }) {
  return (
    <span className={`hz-swap ${className}`}>
      {valores.map((v, i) => {
        let el = v;
        if (i < valores.length - 1) el = <span className="hz-out" style={{ "--d": t(tiempos[i]) }}>{el}</span>;
        if (i > 0) el = <span className="hz-in" style={{ "--d": t(tiempos[i - 1]) }}>{el}</span>;
        return <span key={i}>{el}</span>;
      })}
    </span>
  );
}

/** Texto que se "escribe" en el segundo `at`. */
export function Type({ at = 0, children }) {
  return (
    <span className="hz-type" style={{ "--d": t(at) }}>
      {children}
    </span>
  );
}

/**
 * Toque sobre el elemento padre (que tiene que ser position: relative).
 * En la notebook, una flecha de mouse llega desde (fx, fy) y hace clic;
 * en el celular, un dedo (círculo) toca. Más el efecto de onda.
 */
export function Tap({ at, modo = "desktop", fx = "4em", fy = "3em" }) {
  return (
    <span aria-hidden="true" className="hz-tap" style={{ "--d": t(at), "--dc": t(Math.max(0, at - 0.7)), "--fx": fx, "--fy": fy }}>
      <span className="hz-ripple" />
      {modo === "desktop" ? (
        <svg className="hz-cursor" viewBox="0 0 16 22" width="1.25em" height="1.7em">
          <path d="M1 1 L1 17 L5 13 L8 20 L11 19 L8 12 L14 12 Z" fill="#111" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      ) : (
        <span className="hz-finger" />
      )}
    </span>
  );
}

/** Desplaza el contenido hacia arriba `y` (ej. "-20em") entre `at` y `at + dur`. */
export function Scroll({ at, dur = 1.4, y, className = "", children }) {
  return (
    <div className={`hz-scroll ${className}`} style={{ "--d": t(at), "--t": t(dur), "--y": y }}>
      {children}
    </div>
  );
}

/** Foto de ejemplo: degradado con un ícono al centro. */
export function Foto({ desde, hasta, icon: Icon, className = "" }) {
  return (
    <div className={`hz-foto ${className}`} style={{ background: `linear-gradient(135deg, ${desde}, ${hasta})` }}>
      {Icon && <Icon size="40%" strokeWidth={1.6} color="rgba(255,255,255,.9)" />}
    </div>
  );
}

/** Barra de estado del celular. */
export function StatusBar({ oscura = false }) {
  return (
    <div className={`hz-status ${oscura ? "hz-status-dark" : ""}`}>
      <span>9:41</span>
      <span className="hz-status-icons">
        <i /><i /><i />
      </span>
    </div>
  );
}
