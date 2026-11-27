import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sedes, getSede, planes } from "@/lib/data";
import { SedeVisual } from "@/components/SedeVisual";
import { VisitaForm } from "@/components/VisitaForm";
import { PrefillButton } from "@/components/PrefillButton";
import { EstadoApertura } from "@/components/EstadoApertura";
import { Icon, iconoDestacado } from "@/components/Icon";

export function generateStaticParams() {
  return sedes.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sedes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sede = getSede(slug);
  if (!sede) return {};
  return { title: `Coworking en ${sede.barrio}`, description: sede.resumen };
}

const incluido = [
  { icon: "wifi", label: "Wifi 1 Gb" },
  { icon: "coffee", label: "Café y té" },
  { icon: "phone", label: "Cabinas" },
  { icon: "key", label: "Taquillas" },
  { icon: "mail", label: "Correo" },
  { icon: "calendar", label: "Eventos" },
];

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
              <EstadoApertura apertura={sede.apertura} />
              <p className="lead">{sede.descripcion}</p>
              <ul className="chips">
                {sede.destacados.map((d) => (
                  <li key={d}><Icon name={iconoDestacado[d] ?? "check"} size={16} /> {d}</li>
                ))}
              </ul>
              <div className="hero-actions">
                <PrefillButton values={{ sede: sede.slug }} className="btn btn-orange">Reservar visita</PrefillButton>
                <PrefillButton values={{ sede: sede.slug, tipo: "daypass" }} className="btn btn-ghost">Probar un día · 18 €</PrefillButton>
              </div>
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
          <div className="info-block"><h3><Icon name="pin" size={16} /> Dirección</h3><p>{sede.direccion}</p></div>
          <div className="info-block"><h3><Icon name="bike" size={16} /> Metro</h3><p>{sede.metro}</p></div>
          <div className="info-block"><h3><Icon name="clock" size={16} /> Horario</h3><p>{sede.horario}</p></div>
          <div className="info-block"><h3><Icon name="building" size={16} /> Espacio</h3><p>{sede.metros} m² · {sede.puestos} puestos · {sede.salas} salas</p></div>
        </div>
        <div className="container">
          <div className="incluido">
            <h2 className="h3">Incluido en todos los planes</h2>
            <ul>
              {incluido.map((i) => (
                <li key={i.label}><Icon name={i.icon} size={24} /><span>{i.label}</span></li>
              ))}
            </ul>
          </div>
          <iframe
            className="map"
            title={`Mapa de ${sede.nombre}`}
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(sede.direccion)}&output=embed`}
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container sede-precios">
          <div>
            <div className="section-head"><h2>Planes en {sede.barrio}</h2></div>
            <div className="planes-mini">
              {planes.map((p) => (
                <PrefillButton key={p.id} values={{ sede: sede.slug, tipo: p.id }} className="plan-mini">
                  <span>{p.nombre}</span>
                  <strong>{p.id === "oficina" ? "desde " : ""}{p.precio}€/{p.unidad}</strong>
                </PrefillButton>
              ))}
            </div>
          </div>
          <div>
            <div className="section-head"><h2>Salas de reuniones</h2></div>
            <ul className="salas-lista">
              {sede.salas_detalle.map((s) => (
                <li key={s.nombre}>
                  <div>
                    <strong>{s.nombre}</strong>
                    <span><Icon name="users" size={15} /> hasta {s.personas} personas</span>
                  </div>
                  <PrefillButton values={{ sede: sede.slug, tipo: "sala" }} className="sala-reservar">
                    {s.precioHora} €/h →
                  </PrefillButton>
                </li>
              ))}
            </ul>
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
