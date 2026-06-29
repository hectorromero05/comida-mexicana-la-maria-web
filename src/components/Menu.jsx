const dishes = [
  ["Comida corrida mexicana", "Platillo completo con sazón casero, ideal para comer bien sin complicarte."],
  ["Antojitos de la casa", "Tortillas, salsas y guarniciones pensadas para compartir al centro."],
  ["Especialidad La María", "Recomendación del día con ingredientes frescos y porciones generosas."],
  ["Para llevar", "Pide por WhatsApp y pasa por tu comida cuando esté lista."],
];

export default function Menu() {
  return (
    <section className="menu section" id="menu" aria-labelledby="menu-title">
      <div className="section-heading">
        <p className="eyebrow">Menú y especialidades</p>
        <h2 id="menu-title">Sabores mexicanos para antojo, comida y sobremesa.</h2>
      </div>
      <div className="menu-grid">
        {dishes.map(([title, description], index) => (
          <article className="dish-card" key={title}>
            <span className="dish-number">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
