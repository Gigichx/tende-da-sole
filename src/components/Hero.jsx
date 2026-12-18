import Link from "./Link.jsx";
import Arrow from "./Arrow.jsx";
import { asset } from "../lib/asset.js";

export default function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="wrap hero__in">
        <div className="hero__text">
          <p className="eyebrow">Tende su misura — [Zona da confermare]</p>
          <h1 className="hero__title">
            Ombra <em>su misura</em>, dalla prima misura all'ultimo tassello.
          </h1>
          <p className="lead">
            Progettiamo, montiamo e assistiamo tende da sole, pergotende e tende da interno per
            case, negozi e condomini. Un solo referente dal sopralluogo alla manutenzione.
          </p>
          <div className="hero__actions">
            <Link href="#contatti" className="btn btn--primary">
              Richiedi un preventivo <Arrow />
            </Link>
            <Link href="#servizi" className="hero__link">
              Guarda i servizi <Arrow />
            </Link>
          </div>
          <p className="hero__note">Sopralluogo e preventivo senza impegno.</p>
        </div>

        <figure className="hero__media">
          <img
            src={asset("img/hero.jpg")}
            width={1392}
            height={752}
            alt="Tenda da sole estesa su una terrazza con tavolo e sedie"
            fetchpriority="high"
          />
          <figcaption className="hero__caption">
            <span>
              <strong>Foto segnaposto</strong> — Qui andrà una foto reale di un lavoro del cliente.
            </span>
            <span>Fig. 01</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
