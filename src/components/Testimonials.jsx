import { restaurant } from "../data";

const testimonials = [
  ["Sazón muy casero y atención rápida; perfecto para comer bien por la zona.", "Cliente local"],
  ["La ubicación es práctica y reservar por WhatsApp facilita organizar la visita.", "Visitante de Zapopan"],
  ["Porciones generosas, sabor mexicano y ambiente sencillo para venir en familia.", "Familia frecuente"],
];

export default function Testimonials() {
  return (
    <section className="testimonials section" aria-labelledby="reviews-title">
      <div className="section-heading">
        <p className="eyebrow">Reseñas y prueba social</p>
        <h2 id="reviews-title">Rating {restaurant.rating} en Google Maps.</h2>
        <p className="muted">Actualmente Google muestra {restaurant.reviews} reseñas públicas; mientras llegan nuevas opiniones, destacamos lo que los clientes buscan: sabor, cercanía y facilidad para pedir.</p>
      </div>
      <div className="review-grid">
        {testimonials.map(([text, name]) => (
          <article className="review-card" key={name}>
            <div aria-label="Cinco estrellas">★★★★★</div>
            <p>“{text}”</p>
            <strong>{name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
