import { restaurant } from "../data";

const stats = [
  ["Ubicación", "El Fortín, Zapopan"],
  ["Atención", restaurant.hours],
  ["Contacto", restaurant.phone],
];

export default function About() {
  return (
    <section className="about section" id="historia" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">Historia y confianza</p>
        <h2 id="about-title">Un lugar de barrio para volver por el sabor.</h2>
        <p>
          La María celebra la comida mexicana honesta: recetas reconfortantes, salsas con carácter y servicio directo para que comer rico sea simple. Ideal para vecinos, familias y visitantes que buscan restaurante en Guadalajara/Zapopan cerca de mí.
        </p>
      </div>
      <div className="info-grid">
        {stats.map(([label, value]) => (
          <article className="info-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
