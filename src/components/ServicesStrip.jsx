export default function ServicesStrip() {
  const items = [
    "Rilievo misure a domicilio",
    "Tessuti con protezione UV",
    "Motorizzazioni e sensori",
    "Montaggio con squadra interna",
  ];

  return (
    <section className="strip" aria-label="Cosa offriamo">
      <div className="wrap strip__in">
        {items.map((item, i) => (
          <div className="strip__item" key={i}>
            <span className="strip__num">0{i + 1}</span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
