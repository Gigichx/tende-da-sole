export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Sopralluogo",
      text: "Prendiamo le misure, controlliamo il muro e i vincoli della facciata.",
    },
    {
      num: "02",
      title: "Progetto e preventivo",
      text: "Scegliamo insieme tessuto, colore e comando. Il preventivo è scritto e chiaro.",
    },
    {
      num: "03",
      title: "Installazione",
      text: "Montiamo con la nostra squadra. Di norma una giornata, due per una pergotenda.",
    },
    {
      num: "04",
      title: "Assistenza",
      text: "Regolazioni, manutenzione e ricerca guasti anche dopo anni.",
    },
  ];

  return (
    <section id="processo" className="section section--tint" aria-label="Come lavoriamo">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">02 — Come lavoriamo</p>
            <h2>Quattro passaggi, nessuna sorpresa</h2>
          </div>
        </div>

        <ol className="steps">
          {steps.map((s, i) => (
            <li key={i}>
              <span className="steps__num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
