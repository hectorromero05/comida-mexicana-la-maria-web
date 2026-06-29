import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Location from "./components/Location";
import Footer from "./components/Footer";
import WhatsappButton from "./components/WhatsappButton";
import { whatsappUrl } from "./data";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Location />
        <section className="final-cta" aria-labelledby="cta-title">
          <p className="eyebrow">Reserva fácil por WhatsApp</p>
          <h2 id="cta-title">La mesa, el antojo y el sazón ya están listos.</h2>
          <p>
            Escríbenos para confirmar disponibilidad, pedir recomendaciones o abrir la ruta en Google Maps antes de salir.
          </p>
          <div className="cta-actions">
            <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Reservar por WhatsApp con COMIDA MEXICANA LA MARÍA">
              Reservar ahora
            </a>
            <a className="btn btn-ghost" href="#ubicacion">Ver ubicación</a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
