export default function FAQSection() {
  const faqs = [
    {
      q: "Quanto costa una tenda da sole?",
      a: "Dipende da misure, tessuto e tipo di comando. Il preventivo arriva dopo il sopralluogo ed è gratuito. <mark class=\"todo\">[confermare con il cliente]</mark>",
    },
    {
      q: "Fate il sopralluogo a domicilio?",
      a: "Sì, in tutta la zona servita. Si prenota dal form o per telefono.",
    },
    {
      q: "Servono permessi del Comune?",
      a: "Per molte installazioni serve una comunicazione al Comune. In area vincolata serve un'autorizzazione. Verifichiamo noi la pratica. <mark class=\"todo\">[da confermare: il cliente segue le pratiche?]</mark>",
    },
    {
      q: "Quanto tempo dura il montaggio?",
      a: "Di norma una giornata per una tenda da sole. Due giorni per una pergotenda. <mark class=\"todo\">[confermare con il cliente]</mark>",
    },
  ];

  return (
    <section className="section" aria-label="Domande frequenti">
      <div className="wrap faq-layout">
        <div className="section__head">
          <p className="eyebrow">05 — Domande frequenti</p>
          <h2>Le domande che ci fanno più spesso</h2>
        </div>

        <div className="faq">
          {faqs.map((f, i) => (
            <details key={i}>
              <summary dangerouslySetInnerHTML={{ __html: f.q }} />
              <p dangerouslySetInnerHTML={{ __html: f.a }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
