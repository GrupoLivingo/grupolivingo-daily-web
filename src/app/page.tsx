import Link from "next/link";
import { sedes, planes, servicios, faqs } from "@/lib/data";
import { SedeVisual } from "@/components/SedeVisual";
import { VisitaForm } from "@/components/VisitaForm";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Coworking en Madrid · 4 sedes</p>
            <h1>
              Tu sitio para trabajar bien, <em>cada día</em>
              <span className="logo-dot inline" aria-hidden="true" />
            </h1>
            <p className="lead">
              Espacios luminosos en Chamberí, Malasaña, Castellana y Lavapiés. Puestos flexibles, mesas fijas
              y oficinas privadas. Sin permanencia, con café de verdad.
            </p>
            <div className="hero-actions">
              <Link href="#visita" className="btn btn-orange">Reserva una visita gratis</Link>
              <Link href="#planes" className="btn btn-ghost">Ver planes</Link>
            </div>
            <dl className="stats">
              <div><dt>Sedes</dt><dd>4</dd></div>
              <div><dt>Desde</dt><dd>18€<small>/día</small></dd></div>
              <div><dt>Permanencia</dt><dd>0</dd></div>
            </dl>
          </div>
          <div className="hero-mosaic" aria-hidden="true">
            <SedeVisual sede={sedes[1]} tall eager sizes="(max-width: 860px) 60vw, 30vw" />
            <SedeVisual sede={sedes[0]} eager sizes="(max-width: 860px) 40vw, 22vw" />
            <SedeVisual sede={sedes[3]} eager sizes="(max-width: 860px) 40vw, 22vw" />
          </div>
        </div>
      </section>

      <section id="sedes" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Sedes</p>
            <h2>Cuatro barrios, una misma forma de trabajar</h2>
            <p>Con Day Pass y Flex puedes moverte entre todas las sedes según te convenga.</p>
          </div>
          <div className="sedes-grid">
            {sedes.map((s) => (
              <Link key={s.slug} href={`/sedes/${s.slug}`} className="sede-card">
                <SedeVisual sede={s} />
                <div className="sede-card-body">
                  <div className="sede-card-top">
                    <h3>{s.barrio}</h3>
                    <span className="arrow" aria-hidden="true">→</span>
                  </div>
                  <p>{s.resumen}</p>
                  <p className="meta">{s.puestos} puestos · {s.salas} salas · {s.metro.split(" · ")[0]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="planes" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Planes</p>
            <h2>Paga por lo que usas</h2>
            <p>Precios sin IVA. Todos los planes incluyen café, wifi y acceso a la comunidad.</p>
          </div>
          <div className="planes-grid">
            {planes.map((p) => (
              <article key={p.nombre} className={`plan${p.destacado ? " plan-featured" : ""}`}>
                {p.destacado && <span className="badge">El más elegido</span>}
                <h3>{p.nombre}</h3>
                <p className="plan-desc">{p.descripcion}</p>
                <p className="price">
                  {p.nombre === "Oficina privada" && <span className="from">desde </span>}
                  {p.precio}€<span>/{p.unidad}</span>
                </p>
                <ul>
                  {p.incluye.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <Link href="#visita" className={`btn ${p.destacado ? "btn-orange" : "btn-dark"} btn-block`}>
                  Empezar
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Servicios</p>
            <h2>Todo lo que necesitas, nada que te distraiga</h2>
          </div>
          <div className="servicios-grid">
            {servicios.map((s, i) => (
              <div key={s.titulo} className="servicio">
                <span className="servicio-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section quote-section">
        <div className="container">
          <blockquote className="quote">
            <p>“Llevaba años trabajando desde casa. En daily he recuperado la rutina, y de paso he encontrado a mi socia.”</p>
            <footer>Lucía M. · Diseñadora, residente en Malasaña</footer>
          </blockquote>
        </div>
      </section>

      <section id="faq" className="section section-alt">
        <div className="container faq-grid">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2>Preguntas frecuentes</h2>
            <p>¿No encuentras lo que buscas? Escríbenos a <a href="mailto:hola@daily.example">hola@daily.example</a>.</p>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.pregunta}>
                <summary>{f.pregunta}</summary>
                <p>{f.respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="visita" className="section cta">
        <div className="container cta-grid">
          <div>
            <p className="eyebrow light">Visita</p>
            <h2>Ven a conocernos</h2>
            <p>Te enseñamos el espacio en 20 minutos y te invitamos a quedarte a trabajar el resto del día.</p>
          </div>
          <div className="cta-card">
            <VisitaForm sedes={sedes.map(({ slug, barrio }) => ({ slug, barrio }))} />
          </div>
        </div>
      </section>
    </>
  );
}
