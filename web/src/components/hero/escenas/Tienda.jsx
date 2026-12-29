import { Backpack, Check, Footprints, Search, Shirt, ShoppingCart, Truck, Watch } from "lucide-react";
import { Foto, In, Pop, Sel, StatusBar, Swap, Tap } from "./ui";

const PRODUCTOS = [
  { nombre: "Zapatillas Runner", precio: "$ 89.990", foto: ["#c4b5fd", "#6d28d9"], icon: Footprints },
  { nombre: "Mochila Urbana", precio: "$ 45.500", foto: ["#93c5fd", "#1d4ed8"], icon: Backpack },
  { nombre: "Buzo Oversize", precio: "$ 52.000", foto: ["#f9a8d4", "#be185d"], icon: Shirt },
  { nombre: "Reloj Sport", precio: "$ 67.300", foto: ["#99f6e4", "#0f766e"], icon: Watch },
];

const Logo = () => <span className="hz-logo hz-logo-wide">URBANA</span>;

const Carrito = ({ at }) => (
  <span className="hz-cart">
    <ShoppingCart size="1.3em" />
    <Swap className="hz-badge" valores={["0", "1"]} tiempos={[at]} />
  </span>
);

const BotonAgregar = ({ at, texto = "Agregar", modo }) => (
  <span className="hz-btn hz-btn-block relative">
    <Swap valores={[texto, <><Check size="1em" strokeWidth={3} /> Agregado</>]} tiempos={[at + 0.2]} />
    <Tap at={at} modo={modo} fx="5em" fy="4em" />
  </span>
);

function Desktop() {
  return (
    <div className="hz-site">
      <nav className="hz-nav">
        <Logo />
        <span className="hz-searchbox"><Search size="1em" /> Buscar productos</span>
        <Carrito at={1.6} />
      </nav>
      <div className="hz-banner"><Truck size="1.1em" /> Envío gratis a todo el país · 6 cuotas sin interés</div>
      <div className="hz-pad">
        <div className="hz-grid4">
          {PRODUCTOS.map((p, i) => (
            <div key={p.nombre} className="hz-card">
              <Foto desde={p.foto[0]} hasta={p.foto[1]} icon={p.icon} className="h-[8em]" />
              <div className="hz-card-body">
                <span>{p.nombre}</span>
                <b className="hz-price">{p.precio}</b>
                {i === 0 ? <BotonAgregar at={1.3} /> : <span className="hz-btn hz-btn-block hz-btn-ghost">Agregar</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <In at={2.4} className="hz-drawer">
        <b>Tu carrito</b>
        <div className="hz-drawer-item">
          <Foto desde={PRODUCTOS[0].foto[0]} hasta={PRODUCTOS[0].foto[1]} icon={PRODUCTOS[0].icon} className="hz-thumb" />
          <span>Zapatillas Runner<br /><span className="hz-muted">Talle 40 · x1</span></span>
        </div>
        <div className="hz-drawer-total"><span>Total</span><b>$ 89.990</b></div>
        <span className="hz-btn hz-btn-mp relative">
          Pagar con Mercado Pago
          <Tap at={3.5} fx="-4em" fy="4em" />
        </span>
        <span className="hz-muted hz-center">Envío gratis · Llega en 48 hs</span>
      </In>
    </div>
  );
}

function Mobile() {
  const p = PRODUCTOS[0];
  return (
    <div className="hz-site">
      <StatusBar />
      <nav className="hz-nav">
        <Logo />
        <Carrito at={2.2} />
      </nav>
      <Foto desde={p.foto[0]} hasta={p.foto[1]} icon={p.icon} className="h-[15em]" />
      <div className="hz-pad">
        <span className="hz-muted">Running</span>
        <p className="hz-h2">{p.nombre}</p>
        <b className="hz-price hz-price-lg">{p.precio}</b>
        <span className="hz-ok">6 cuotas sin interés</span>
        <span className="hz-label">Talle</span>
        <div className="hz-sizes">
          <span>38</span><span>39</span>
          <Sel at={1.1} className="relative">
            40
            <Tap at={1.1} modo="mobile" />
          </Sel>
          <span>41</span><span>42</span>
        </div>
        <BotonAgregar at={2} texto="Agregar al carrito" modo="mobile" />
      </div>
      <Pop at={2.9} className="hz-toast hz-toast-mp">
        <Check size="1.2em" strokeWidth={3} />
        <span>Agregado · Pagá con Mercado Pago</span>
      </Pop>
    </div>
  );
}

export default function Tienda({ modo }) {
  return modo === "desktop" ? <Desktop /> : <Mobile />;
}
