import { asset } from "../lib/asset.js";

export default function GallerySection() {
  return (
    <section id="realizzazioni" className="section" aria-label="Realizzazioni">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">03 — Realizzazioni</p>
            <h2>Lavori in zona</h2>
          </div>
          <p className="section__intro">
            Le immagini qui sotto sono generate per la bozza. Prima della pubblicazione vanno
            sostituite con foto reali dei lavori.
          </p>
        </div>

        <div className="gallery">
          <figure className="gallery__big">
            <div className="gallery__media">
              <img
                src={asset("img/hero.jpg")}
                width={1392}
                height={752}
                alt="Terrazza coperta da una tenda da sole"
                loading="lazy"
              />
            </div>
            <figcaption>
              <strong>Segnaposto</strong> Terrazza privata · [Comune]
            </figcaption>
          </figure>

          <div className="gallery__col">
            <figure>
              <div className="gallery__media">
                <img
                  src={asset("img/pergotenda.jpg")}
                  width={1184}
                  height={880}
                  alt="Pergotenda installata su un terrazzo"
                  loading="lazy"
                />
              </div>
              <figcaption>
                <strong>Segnaposto</strong> Pergotenda · [Comune]
              </figcaption>
            </figure>
            <figure>
              <div className="gallery__media">
                <img
                  src={asset("img/tenda-interno.jpg")}
                  width={1184}
                  height={880}
                  alt="Tenda interna in un soggiorno luminoso"
                  loading="lazy"
                />
              </div>
              <figcaption>
                <strong>Segnaposto</strong> Tenda da interno · [Comune]
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
