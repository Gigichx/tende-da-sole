import { useState } from "react";
import Link from "./Link.jsx";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sitehead" aria-label="Intestazione">
      <div className="wrap sitehead__in">
        <Link href="./" className="brand" aria-label="Tende da Sole, home">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">Tende da Sole</span>
        </Link>

        <button
          className="navtoggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="nav"
          onClick={() => setIsOpen((o) => !o)}
        >
          <span className="navtoggle__bars" aria-hidden="true" />
          <span className="visually-hidden">{isOpen ? "Chiudi il menu" : "Apri il menu"}</span>
        </button>

        <nav id="nav" className={`nav ${isOpen ? "is-open" : ""}`} aria-label="Voci del sito">
          <Link href="#servizi" onClick={() => setIsOpen(false)}>
            Servizi
          </Link>
          <Link href="#processo" onClick={() => setIsOpen(false)}>
            Come lavoriamo
          </Link>
          <Link href="#realizzazioni" onClick={() => setIsOpen(false)}>
            Realizzazioni
          </Link>
          <Link href="#azienda" onClick={() => setIsOpen(false)}>
            Azienda
          </Link>
          <Link href="#contatti" className="nav__cta" onClick={() => setIsOpen(false)}>
            Preventivo gratuito
          </Link>
        </nav>
      </div>
    </header>
  );
}
