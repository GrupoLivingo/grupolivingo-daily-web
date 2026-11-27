import Link from "next/link";
import { contacto } from "@/lib/data";
import { Icon } from "./Icon";

export function FloatingActions() {
  const msg = encodeURIComponent("Hola daily, me gustaría información sobre vuestros espacios.");
  return (
    <>
      <a
        className="whatsapp"
        href={`https://wa.me/${contacto.whatsapp}?text=${msg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
      >
        <Icon name="whatsapp" size={26} />
      </a>
      <div className="mobile-cta">
        <a href={`tel:${contacto.telefonoHref}`} className="btn btn-ghost-light">Llamar</a>
        <Link href="/#visita" className="btn btn-accent">Reservar visita</Link>
      </div>
    </>
  );
}
