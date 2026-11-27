import Link from "next/link";

export function Logo({ size = "md", invert = false }: { size?: "sm" | "md" | "lg"; invert?: boolean }) {
  return (
    <Link href="/" className={`logo logo-${size}${invert ? " logo-invert" : ""}`} aria-label="daily, inicio">
      daily<span className="logo-dot" aria-hidden="true" />
    </Link>
  );
}
