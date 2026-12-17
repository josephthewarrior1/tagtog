import { FaWhatsapp } from "react-icons/fa6";
import styles from "./ContactLinks.module.css";

const whatsappNumber = "628138981937";
const whatsappMessage = "Halo tim TAGTOG, saya ingin berkonsultasi tentang kebutuhan acara saya.";

export function WhatsAppLink({ floating = false }: { floating?: boolean }) {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={floating ? styles.floating : styles.inline}
      aria-label="Chat with TAGTOG on WhatsApp"
    >
      <FaWhatsapp size={floating ? 30 : 16} aria-hidden="true" />
      <span>{floating ? "Chat on WhatsApp" : "WhatsApp"}</span>
    </a>
  );
}
