import Link from "next/link";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className="nav" aria-label="Principal">
          <Link href="/#sedes">Sedes</Link>
          <Link href="/#planes">Planes</Link>
          <Link href="/#servicios">Servicios</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
        <Link href="/#visita" className="btn btn-dark btn-sm">
          Reservar visita
        </Link>
      </div>
    </header>
  );
}
