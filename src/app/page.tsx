import Link from "next/link";
import {
  sedes,
  servicios,
  faqs,
  tiposEspacio,
  cifras,
  empresas,
  testimonios,
  eventos,
  comparativa,
  planes,
  oficinaVirtual,
} from "@/lib/data";
import { SedeVisual } from "@/components/SedeVisual";
import { VisitaForm } from "@/components/VisitaForm";
import { Buscador } from "@/components/Buscador";
import { PlanesSection } from "@/components/PlanesSection";
import { PrefillButton } from "@/components/PrefillButton";
import { Icon } from "@/components/Icon";

const sedesLite = sedes.map(({ slug, barrio }) => ({ slug, barrio }));

const fechaEvento = (iso: string) => {
  const d = new Date(iso + "T12:00:00");
  return {
    dia: d.getDate(),
    mes: d.toLocaleDateString("es-ES", { month: "short" }).replace(".", ""),
  };
};

const salas = [
  { nombre: "Cabina", personas: "1–2 personas", precio: "desde 10 €/h", texto: "Llamadas y videollamadas sin ruido." },
  { nombre: "Sala pequeña", personas: "4–6 personas", precio: "desde 20 €/h", texto: "Reuniones de equipo y entrevistas." },
  { nombre: "Sala grande", personas: "10–20 personas", precio: "desde 40 €/h", texto: "Formaciones, juntas y workshops." },
  { nombre: "Sala de eventos", personas: "hasta 80 personas", precio: "desde 90 €/h", texto: "Presentaciones, meetups y afterworks." },
];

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
            <p className="rating">
              <span className="stars" aria-hidden="true">★★★★★</span> <strong>4,9</strong> · 320 reseñas en Google
            </p>
          </div>
          <div className="hero-mosaic" aria-hidden="true">
            <SedeVisual sede={sedes[1]} tall eager sizes="(max-width: 860px) 60vw, 30vw" />
            <SedeVisual sede={sedes[0]} eager sizes="(max-width: 860px) 40vw, 22vw" />
            <SedeVisual sede={sedes[3]} eager sizes="(max-width: 860px) 40vw, 22vw" />
          </div>
        </div>
        <div className="container">
          <Buscador sedes={sedesLite} />
        </div>
      </section>

      <section className="logos" aria-label="Empresas que trabajan en daily">
        <div className="container logos-inner">
          <p>Equipos que ya trabajan en daily</p>
          <ul>
            {empresas.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Espacios</p>
            <h2>¿Qué necesitas?</h2>
            <p>Desde un día suelto hasta la oficina de todo tu equipo. Cambia de plan cuando quieras.</p>
          </div>
          <div className="tipos-grid">
            {tiposEspacio.map((t) => (
              <PrefillButton key={t.id} values={{ tipo: t.id }} className="tipo-card">
                <span className="tipo-icon"><Icon name={t.icon} size={26} /></span>
                <h3>{t.nombre}</h3>
                <p>{t.texto}</p>
                <span className="tipo-desde">desde <strong>{t.desde}</strong></span>
              </PrefillButton>
            ))}
          </div>
        </div>
      </section>

      <section id="sedes" className="section section-alt">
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
                  <p className="meta"><Icon name="pin" size={15} /> {s.metro.split(" · ")[0]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-band-grid">
          {cifras.map((c) => (
            <div key={c.label}>
              <strong>{c.valor}</strong>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="planes" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Planes</p>
            <h2>Paga por lo que usas</h2>
            <p>Precios sin IVA. Todos incluyen café, wifi y acceso a la comunidad.</p>
          </div>
          <PlanesSection />

          <div className="virtual">
            <div>
              <p className="eyebrow">Oficina virtual</p>
              <h3>Tu empresa en Madrid por {oficinaVirtual.precio} €/mes</h3>
              <ul className="virtual-list">
                {oficinaVirtual.incluye.map((i) => (
                  <li key={i}><Icon name="check" size={18} /> {i}</li>
                ))}
              </ul>
            </div>
            <PrefillButton values={{ tipo: "virtual" }} className="btn btn-dark">Contratar oficina virtual</PrefillButton>
          </div>

          <details className="comparativa">
            <summary>Comparar todos los planes</summary>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Característica</span></th>
                    {planes.map((p) => <th key={p.id} scope="col">{p.nombre}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {comparativa.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {planes.map((p) => {
                        const v = row.valores[p.id];
                        return (
                          <td key={p.id}>
                            {v === true ? (
                              <span className="yes"><Icon name="check" size={18} /><span className="sr-only">Sí</span></span>
                            ) : v === false ? (
                              <span className="no"><Icon name="x" size={16} /><span className="sr-only">No</span></span>
                            ) : (
                              v
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <section id="salas" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Salas de reuniones</p>
            <h2>Reserva una sala por horas, sin ser miembro</h2>
            <p>Pantalla, videoconferencia, pizarra y café incluidos. Los miembros tienen horas gratis cada mes y un 20 % de descuento en las extra.</p>
          </div>
          <div className="salas-grid">
            {salas.map((s) => (
              <div key={s.nombre} className="sala-card">
                <Icon name="users" size={24} />
                <h3>{s.nombre}</h3>
                <p className="sala-cap">{s.personas}</p>
                <p>{s.texto}</p>
                <p className="sala-precio">{s.precio}</p>
              </div>
            ))}
          </div>
          <PrefillButton values={{ tipo: "sala" }} className="btn btn-dark">Reservar una sala</PrefillButton>
        </div>
      </section>

      <section id="empresas" className="section empresas">
        <div className="container empresas-grid">
          <div>
            <p className="eyebrow light">Para empresas</p>
            <h2>Oficinas a medida para equipos de 5 a 50 personas</h2>
            <p className="empresas-lead">
              Diseñamos, amueblamos y gestionamos tu oficina. Tú solo te preocupas de tu negocio. Contrato flexible que crece contigo.
            </p>
            <PrefillButton values={{ tipo: "oficina" }} className="btn btn-accent">Hablar con nuestro equipo</PrefillButton>
          </div>
          <ul className="empresas-list">
            <li><Icon name="building" /><div><strong>Oficina lista en 2 semanas</strong><span>Mobiliario, red y señalética con tu marca.</span></div></li>
            <li><Icon name="key" /><div><strong>Todo en una factura</strong><span>Alquiler, limpieza, suministros, internet y café.</span></div></li>
            <li><Icon name="users" /><div><strong>Crece sin mudarte</strong><span>Añade puestos o despachos dentro de la misma sede.</span></div></li>
            <li><Icon name="calendar" /><div><strong>Salas y eventos incluidos</strong><span>Bolsa de horas para reuniones, formaciones y kick-offs.</span></div></li>
          </ul>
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

      <section id="comunidad" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Comunidad</p>
            <h2>Próximos eventos</h2>
            <p>Abiertos a miembros y, muchos de ellos, también a quien quiera conocernos.</p>
          </div>
          <div className="eventos-grid">
            {eventos.map((e) => {
              const f = fechaEvento(e.fecha);
              return (
                <article key={e.titulo} className="evento">
                  <div className="evento-fecha">
                    <strong>{f.dia}</strong>
                    <span>{f.mes}</span>
                  </div>
                  <div>
                    <span className="evento-tipo">{e.tipo}</span>
                    <h3>{e.titulo}</h3>
                    <p>{e.hora} · daily {e.sede}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head">
              <p className="eyebrow">Opiniones</p>
              <h2>Lo que dicen quienes trabajan aquí</h2>
            </div>
            <p className="rating big">
              <span className="stars" aria-hidden="true">★★★★★</span> <strong>4,9</strong> · 320 reseñas en Google
            </p>
          </div>
          <div className="testimonios-grid">
            {testimonios.map((t) => (
              <figure key={t.nombre} className="testimonio">
                <span className="stars" aria-label="5 de 5 estrellas">★★★★★</span>
                <blockquote>“{t.texto}”</blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden="true">{t.nombre[0]}</span>
                  <span><strong>{t.nombre}</strong>{t.rol}</span>
                </figcaption>
              </figure>
            ))}
          </div>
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
            <ul className="cta-bullets">
              <li><Icon name="check" size={18} /> Día de prueba gratis</li>
              <li><Icon name="check" size={18} /> Respuesta en menos de 24 h</li>
              <li><Icon name="check" size={18} /> Sin compromiso ni permanencia</li>
            </ul>
          </div>
          <div className="cta-card">
            <VisitaForm sedes={sedesLite} />
          </div>
        </div>
      </section>
    </>
  );
}
