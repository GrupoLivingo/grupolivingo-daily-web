import Link from "next/link";
import { Logo } from "./Logo";
import { sedes } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo size="lg" invert />
          <p className="footer-claim">Espacios para trabajar bien, cada día.</p>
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
            <li><Link href="/#servicios">Servicios</Link></li>
            <li><Link href="/#faq">Preguntas frecuentes</Link></li>
            <li><Link href="/#visita">Reservar visita</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contacto</h3>
          <ul>
            <li><a href="mailto:hola@daily.example">hola@daily.example</a></li>
            <li><a href="tel:+34910000000">+34 910 000 000</a></li>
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
