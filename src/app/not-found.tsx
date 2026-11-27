import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <h1>404<span className="logo-dot inline" aria-hidden="true" /></h1>
        <p className="lead">Esta página se ha tomado el día libre.</p>
        <Link href="/" className="btn btn-dark">Volver al inicio</Link>
      </div>
    </section>
  );
}
