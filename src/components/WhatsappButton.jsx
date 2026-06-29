import { whatsappUrl } from "../data";

export default function WhatsappButton() {
  return (
    <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp para reservar o pedir">
      <span>☘</span>
    </a>
  );
}
