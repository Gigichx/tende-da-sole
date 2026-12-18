import { useState } from "react";
import Link from "./Link.jsx";
import Arrow from "./Arrow.jsx";

export default function ContactSection() {
  const [status, setStatus] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus({
      text: "Questa è una bozza: il form non invia ancora nulla. Scrivi a info@esempio.it o chiama il numero indicato.",
      hidden: false,
    });
  };

  return (
    <section id="contatti" className="section contact" aria-label="Contatti">
      <div className="wrap contact__in">
        <div className="contact__text">
          <p className="eyebrow">06 — Contatti</p>
          <h2>Parliamo del tuo spazio</h2>
          <p className="lead">
            Raccontaci cosa vuoi coprire. Ti richiamiamo per fissare il sopralluogo.
          </p>

          <ul className="contact__list">
            <li>
              <span>Telefono</span>
              <a href="tel:+390000000000">
                <mark className="todo">[+39 000 000 0000]</mark>
              </a>
            </li>
            <li>
              <span>Email</span>
              <a href="mailto:info@example.com">
                <mark className="todo">[info@esempio.it]</mark>
              </a>
            </li>
            <li>
              <span>Sede</span>
              <mark className="todo">[Via, numero, CAP, Città]</mark>
            </li>
            <li>
              <span>Orari</span>
              <mark className="todo">[Lun–Ven 8:30–12:30 / 14:00–18:00]</mark>
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={handleSubmit} data-draft-form>
          <p className="form__note" role="note">
            Form in bozza: i dati non vengono inviati finché non colleghiamo l'invio.
          </p>

          <div className="form__grid">
            <div className="form__row form__row--full">
              <label htmlFor="nome">Nome e cognome</label>
              <input id="nome" name="nome" type="text" autoComplete="name" required />
            </div>

            <div className="form__row">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>

            <div className="form__row">
              <label htmlFor="telefono">Telefono</label>
              <input id="telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" />
            </div>

            <div className="form__row form__row--full">
              <label htmlFor="servizio">Cosa ti serve</label>
              <select id="servizio" name="servizio">
                <option value="">Scegli una voce</option>
                <option>Tenda da sole</option>
                <option>Pergotenda</option>
                <option>Tenda da interno</option>
                <option>Zanzariera o screen</option>
                <option>Manutenzione o riparazione</option>
                <option>Altro</option>
              </select>
            </div>

            <div className="form__row form__row--full">
              <label htmlFor="messaggio">Messaggio</label>
              <textarea
                id="messaggio"
                name="messaggio"
                rows={4}
                placeholder="Misure, piano, tipo di muro, se hai già visto un modello…"
              />
            </div>

            <div className="form__check form__row--full">
              <input id="privacy" name="privacy" type="checkbox" required />
              <label htmlFor="privacy">
                Ho letto la <Link href="privacy/">privacy policy</Link> e acconsento al contatto.
              </label>
            </div>
          </div>

          <button className="btn btn--accent btn--full" type="submit">
            Invia la richiesta <Arrow />
          </button>

          {status && (
            <p className="form__status" data-draft-status hidden={status.hidden}>
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
