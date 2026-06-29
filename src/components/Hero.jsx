import { restaurant, whatsappUrl } from "../data";

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Cocina mexicana en Zapopan · Rating {restaurant.rating}</p>
        <h1 id="hero-title">Sazón de fonda mexicana con una experiencia cálida y moderna.</h1>
        <p className="hero-lead">
          En {restaurant.name} te esperamos con platillos caseros, antojos bien servidos y atención cercana para comer aquí, pedir para llevar o reservar por WhatsApp.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Reservar / pedir por WhatsApp</a>
          <a className="btn btn-secondary" href={restaurant.mapsUrl} target="_blank" rel="noreferrer">Abrir Google Maps</a>
        </div>
      </div>
      <div className="hero-card" aria-label="Fotografía de platillo mexicano">
        <img src="/hero.jpg" alt="Platillo mexicano de COMIDA MEXICANA LA MARÍA" onError={(event) => (event.currentTarget.style.opacity = 0)} />
        <div className="stamp"><strong>4.4★</strong><span>en Google</span></div>
      </div>
    </section>
  );
}
