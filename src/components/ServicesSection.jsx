import { asset } from "../lib/asset.js";

export default function ServicesSection() {
  const cards = [
    {
      num: "01",
      img: "img/pergotenda.jpg",
      alt: "Pergotenda in alluminio su una terrazza",
      title: "Pergotende",
      text: "Strutture in alluminio con lame orientabili. Lo spazio esterno diventa utilizzabile tutto l'anno.",
    },
    {
      num: "02",
      img: "img/tenda-interno.jpg",
      alt: "Tenda da interno chiara abbassata su una finestra",
      title: "Tende da interno",
      text: "Roller, plissettate e romane. Il filtro della luce giusto per ogni stanza, senza opere.",
    },
    {
      num: "03",
      img: "img/zanzariera.jpg",
      alt: "Zanzariera a scomparsa su una portafinestra",
      title: "Zanzariere e screen",
      text: "Zanzariere a scomparsa e teli solari per finestre e portefinestre, anche su misure fuori standard.",
    },
    {
      num: "04",
      plain: true,
      title: "Tende da sole",
      text: "Bracci estensibili, cappottine e tende a caduta. Tessuti acrilici, anche con stampa personalizzata.",
      ticks: [
        "Rilievo misure gratuito",
        "Fissaggi verificati sul muro",
        "Ricambi e sostituzione tessuti",
      ],
    },
  ];

  return (
    <section id="servizi" className="section" aria-label="Servizi">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">01 — Servizi</p>
            <h2>Una soluzione per ogni apertura</h2>
          </div>
          <p className="section__intro">
            Dalla terrazza al soggiorno. Diciamo subito cosa è possibile nel tuo spazio e cosa no.
          </p>
        </div>

        <div className="services-grid">
          {cards.map((card) => (
            <article key={card.num} className={`service ${card.plain ? "service--panel" : ""}`}>
              {card.img && (
                <div className="service__media">
                  <img
                    src={asset(card.img)}
                    width={1184}
                    height={880}
                    alt={card.alt}
                    loading="lazy"
                  />
                </div>
              )}
              <div className="service__meta">
                <span className="service__num">{card.num}</span>
                <h3>{card.title}</h3>
              </div>
              <p>{card.text}</p>
              {card.ticks && (
                <ul className="ticks">
                  {card.ticks.map((t, j) => (
                    <li key={j}>{t}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
