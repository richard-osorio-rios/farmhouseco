// Botón flotante de WhatsApp, migrado 1:1 desde index.html/reservar.html.

import { WHATSAPP_URL } from '@/lib/site';

export default function WhatsAppFloat() {
  return (
    <a id="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
      <i className="bi bi-whatsapp" aria-hidden="true"></i>
    </a>
  );
}
