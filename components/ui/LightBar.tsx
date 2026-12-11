/** Elemento firma 2: barra de luz, de luz a oscuridad. */
export function LightBar({ className = "" }: { className?: string }) {
  return (
    <figure className={className} aria-label="Escala de luz: de tamizar a oscurecer">
      <div className="light-bar" aria-hidden="true" />
      <figcaption className="t-caption mt-3 flex justify-between text-muted">
        <span>Tamiza</span>
        <span>Filtra</span>
        <span>Oscurece</span>
      </figcaption>
    </figure>
  );
}
