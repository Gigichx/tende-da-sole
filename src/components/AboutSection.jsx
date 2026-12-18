import Link from "./Link.jsx";
import Arrow from "./Arrow.jsx";

export default function AboutSection() {
  return (
    <section id="azienda" className="section section--dark" aria-label="Azienda">
      <div className="wrap about">
        <div className="about__text">
          <p className="eyebrow">04 — Azienda</p>
          <h2>
            Artigiani del territorio, dal <mark className="todo">[anno]</mark>
          </h2>
          <p>
            Questa parte racconta l'azienda. Servono le risposte del cliente: anno di fondazione,
            squadra, zona servita, cosa la distingue.
          </p>
          <p>
            Finché non arrivano i dati, il testo resta segnaposto:{" "}
            <mark className="todo">[storia dell'azienda]</mark>,{" "}
            <mark className="todo">[numero di persone]</mark>,{" "}
            <mark className="todo">[perché scegliere noi]</mark>.
          </p>
          <Link href="#contatti" className="btn btn--ghost">
            Conosciamoci <Arrow />
          </Link>
        </div>

        <dl className="stats">
          <div>
            <dt>Anni di attività</dt>
            <dd>
              <mark className="todo">[XX]</mark>
            </dd>
          </div>
          <div>
            <dt>Installazioni</dt>
            <dd>
              <mark className="todo">[N.NNN]</mark>
            </dd>
          </div>
          <div>
            <dt>Comuni serviti</dt>
            <dd>
              <mark className="todo">[XX]</mark>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
