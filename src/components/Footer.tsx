import Link from "next/link";
import { Logo } from "./Logo";
import { sedes, contacto } from "@/lib/data";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo size="lg" invert />
          <p className="footer-claim">Espacios para trabajar bien, cada día.</p>
          <p className="footer-nl-title">Eventos y novedades, una vez al mes</p>
          <Newsletter />
        </div>
        <div>
          <h3>Sedes</h3>
          <ul>
            {sedes.map((s) => (
              <li key={s.slug}>
                <Link href={`/sedes/${s.slug}`}>{s.barrio}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>daily</h3>
          <ul>
            <li><Link href="/#planes">Planes y precios</Link></li>
            <li><Link href="/#salas">Salas de reuniones</Link></li>
            <li><Link href="/#empresas">Para empresas</Link></li>
            <li><Link href="/#comunidad">Eventos</Link></li>
            <li><Link href="/#faq">Preguntas frecuentes</Link></li>
            <li><Link href="/#visita">Reservar visita</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contacto</h3>
          <ul>
            <li><a href={`mailto:${contacto.email}`}>{contacto.email}</a></li>
            <li><a href={`tel:${contacto.telefonoHref}`}>{contacto.telefono}</a></li>
            <li><a href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li>Madrid</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} daily coworking</span>
        <span>Aviso legal · Privacidad · Cookies</span>
      </div>
    </footer>
  );
}
