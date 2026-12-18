import Link from "./Link.jsx";

export default function Footer() {
  return (
    <footer className="sitefoot">
      <div className="wrap sitefoot__in">
        <div>
          <p className="brand brand--foot">
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__name">Tende da Sole</span>
          </p>
          <p className="sitefoot__muted">
            <mark className="todo">[Ragione sociale]</mark> · P.IVA{" "}
            <mark className="todo">[00000000000]</mark>
            <br />
            <mark className="todo">[Sede legale]</mark>
          </p>
        </div>
        <nav aria-label="Link del footer">
          <Link href="#servizi">Servizi</Link>
          <Link href="#realizzazioni">Realizzazioni</Link>
          <Link href="#contatti">Contatti</Link>
          <Link href="privacy/">Privacy</Link>
        </nav>
      </div>
      <div className="wrap sitefoot__bottom">
        <p>© <span data-year>{new Date().getFullYear()}</span> Tende da Sole. Tutti i diritti riservati.</p>
        <p>Bozza interna, non pubblicata. Contenuti e immagini segnaposto.</p>
      </div>
    </footer>
  );
}
