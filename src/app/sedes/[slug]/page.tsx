import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sedes, getSede, planes } from "@/lib/data";
import { SedeVisual } from "@/components/SedeVisual";
import { VisitaForm } from "@/components/VisitaForm";

export function generateStaticParams() {
  return sedes.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sedes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sede = getSede(slug);
  if (!sede) return {};
  return { title: `Coworking en ${sede.barrio}`, description: sede.resumen };
}

export default async function SedePage({ params }: PageProps<"/sedes/[slug]">) {
  const { slug } = await params;
  const sede = getSede(slug);
  if (!sede) notFound();
  const otras = sedes.filter((s) => s.slug !== sede.slug);

  return (
    <>
      <section className="sede-hero">
        <div className="container">
          <Link href="/#sedes" className="back">← Todas las sedes</Link>
          <div className="sede-hero-grid">
            <div>
              <p className="eyebrow">Coworking en {sede.barrio}</p>
              <h1>{sede.nombre}</h1>
              <p className="lead">{sede.descripcion}</p>
              <ul className="chips">
                {sede.destacados.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <Link href="#visita" className="btn btn-orange">Reservar visita</Link>
            </div>
            <SedeVisual sede={sede} tall eager sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="galeria-section">
        <div className="container galeria">
          {sede.fotos.slice(1).map((_, i) => (
            <SedeVisual key={i} sede={sede} index={i + 1} sizes="(max-width: 560px) 100vw, 50vw" />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container sede-info">
          <div className="info-block"><h3>Dirección</h3><p>{sede.direccion}</p></div>
          <div className="info-block"><h3>Metro</h3><p>{sede.metro}</p></div>
          <div className="info-block"><h3>Horario</h3><p>{sede.horario}</p></div>
          <div className="info-block"><h3>Espacio</h3><p>{sede.metros} m² · {sede.puestos} puestos · {sede.salas} salas</p></div>
        </div>
        <div className="container">
          <iframe
            className="map"
            title={`Mapa de ${sede.nombre}`}
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(sede.direccion)}&output=embed`}
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head"><h2>Planes en {sede.barrio}</h2></div>
          <div className="planes-mini">
            {planes.map((p) => (
              <div key={p.nombre} className="plan-mini">
                <span>{p.nombre}</span>
                <strong>{p.nombre === "Oficina privada" ? "desde " : ""}{p.precio}€/{p.unidad}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visita" className="section cta">
        <div className="container cta-grid">
          <div>
            <p className="eyebrow light">Visita</p>
            <h2>Conoce {sede.barrio}</h2>
            <p>Reserva una visita y te invitamos a un día de prueba gratis.</p>
          </div>
          <div className="cta-card">
            <VisitaForm sedes={sedes.map(({ slug, barrio }) => ({ slug, barrio }))} sedeInicial={sede.slug} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><h2>Otras sedes</h2></div>
          <div className="sedes-grid three">
            {otras.map((s) => (
              <Link key={s.slug} href={`/sedes/${s.slug}`} className="sede-card">
                <SedeVisual sede={s} />
                <div className="sede-card-body">
                  <div className="sede-card-top"><h3>{s.barrio}</h3><span className="arrow" aria-hidden="true">→</span></div>
                  <p>{s.resumen}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
