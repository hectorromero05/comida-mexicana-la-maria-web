const images = [
  ["/galeria1.jpg", "Mesa con comida mexicana"],
  ["/galeria2.jpg", "Detalle de platillo casero"],
  ["/galeria3.jpg", "Especialidad mexicana servida"],
];

export default function Gallery() {
  return (
    <section className="gallery section" id="galeria" aria-labelledby="gallery-title">
      <div className="section-heading">
        <p className="eyebrow">Galería</p>
        <h2 id="gallery-title">Un vistazo al sabor antes de llegar.</h2>
      </div>
      <div className="gallery-grid">
        {images.map(([src, alt]) => (
          <figure className="gallery-item" key={src}>
            <img src={src} alt={alt} loading="lazy" onError={(event) => (event.currentTarget.style.opacity = 0)} />
          </figure>
        ))}
      </div>
    </section>
  );
}
