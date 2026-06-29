import { restaurant, whatsappUrl } from "../data";

const links = [
  ["Historia", "#historia"],
  ["Menú", "#menu"],
  ["Galería", "#galeria"],
  ["Ubicación", "#ubicacion"],
];

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Ir al inicio">
        <img src="/logo.png" alt="Logo COMIDA MEXICANA LA MARÍA" onError={(event) => (event.currentTarget.style.display = "none")} />
        <span>La María</span>
      </a>
      <nav aria-label="Navegación principal">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Contactar a ${restaurant.name} por WhatsApp`}>
        WhatsApp
      </a>
    </header>
  );
}
