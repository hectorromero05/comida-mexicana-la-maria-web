import { restaurant, whatsappUrl } from "../data";

export default function Location() {
  return (
    <section className="location section" id="ubicacion" aria-labelledby="location-title">
      <div className="location-copy">
        <p className="eyebrow">Mapa y contacto</p>
        <h2 id="location-title">Llegar a La María es fácil.</h2>
        <p>{restaurant.address}</p>
        <ul>
          <li>Teléfono: <a href="tel:+523319339777">{restaurant.phone}</a></li>
          <li>{restaurant.hours}</li>
          <li>Reservaciones por WhatsApp y ruta directa por Google Maps.</li>
        </ul>
        <div className="cta-actions">
          <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>
          <a className="btn btn-secondary" href={restaurant.mapsUrl} target="_blank" rel="noreferrer">Cómo llegar</a>
        </div>
      </div>
      <iframe title="Mapa de COMIDA MEXICANA LA MARÍA" src={restaurant.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </section>
  );
}
