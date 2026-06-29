import { restaurant } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <img src="/logo.png" alt="" onError={(event) => (event.currentTarget.style.display = "none")} />
        <h2>{restaurant.name}</h2>
        <p>Comida mexicana, ubicación, menú y reservaciones por WhatsApp.</p>
      </div>
      <address>{restaurant.address}<br /><a href="tel:+523319339777">{restaurant.phone}</a></address>
      <small>© 2026 {restaurant.name}. Todos los derechos reservados.</small>
    </footer>
  );
}
