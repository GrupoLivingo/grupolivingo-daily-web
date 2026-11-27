import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className="nav" aria-label="Principal">
          <Link href="/#sedes">Sedes</Link>
          <Link href="/#planes">Planes</Link>
          <Link href="/#salas">Salas</Link>
          <Link href="/#empresas">Empresas</Link>
          <Link href="/#comunidad">Comunidad</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
        <Link href="/#visita" className="btn btn-dark btn-sm">
          Reservar visita
        </Link>
        <MobileMenu />
      </div>
    </header>
  );
}
