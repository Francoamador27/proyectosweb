/**
 * Marcos de notebook y celular del hero animado.
 * Adentro, 1em = 1/64 del ancho de la pantalla de la notebook y 1/22 del ancho
 * del celular (container queries), así las escenas escalan con el tamaño.
 */
import { Lock } from "lucide-react";

export function Notebook({ dominio, children }) {
  return (
    <div className="hz-laptop">
      <div className="hz-laptop-lid">
        <div className="hz-laptop-screen">
          <div className="hz-browser">
            <span className="hz-browser-dots"><i /><i /><i /></span>
            <span className="hz-url"><Lock size="0.9em" /> {dominio}</span>
          </div>
          <div className="hz-screen-body">{children}</div>
        </div>
      </div>
      <div className="hz-laptop-base" />
    </div>
  );
}

export function Celular({ children }) {
  return (
    <div className="hz-phone">
      <div className="hz-phone-screen">
        <span className="hz-notch" />
        <div className="hz-screen-body">{children}</div>
      </div>
    </div>
  );
}
