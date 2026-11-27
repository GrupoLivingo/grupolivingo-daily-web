import Image from "next/image";
import type { Sede } from "@/lib/data";

// Foto de la sede. `index` elige cuál de las fotos de la sede mostrar.
export function SedeVisual({
  sede,
  tall = false,
  index = 0,
  eager = false,
  sizes = "(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 25vw",
}: {
  sede: Sede;
  tall?: boolean;
  index?: number;
  eager?: boolean;
  sizes?: string;
}) {
  const foto = sede.fotos[index] ?? sede.fotos[0];
  return (
    <div className={`visual${tall ? " visual-tall" : ""}`}>
      <Image src={foto.src} alt={foto.alt} fill sizes={sizes} {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})} />
    </div>
  );
}
