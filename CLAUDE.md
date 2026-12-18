# CLAUDE — Tende da Sole

## Stato

Bozza da mostrare al cliente. I contenuti sono segnaposto in attesa del meeting.
Stack rinnovato: React + Vite + Tailwind, con un nuovo design editoriale.

## Dati confermati

| Voce | Valore |
| --- | --- |
| Brand | Tende da sole (nome provvisorio) |
| Dominio | Nessuno. Segnaposto: `https://tendedasole.it` |
| Stack | React 18 + Vite 5 + Tailwind CSS 3. Anteprima su GitHub Pages. Nessun backend. |
| Form / admin | Solo form contatti, non ancora collegato |
| Anteprima | https://gigichx.github.io/tende-da-sole/ — GitHub Pages, action `.github/workflows/pages.yml` a ogni push su `main` |

## Architettura

```
index.html               Entry Vite della home (meta SEO, font, #root)
privacy/index.html       Privacy policy (seconda entry Vite, HTML statico)
src/main.jsx             Monta App React
src/App.jsx              Compone le sezioni
src/components/          Header, Hero, ServicesStrip, ServicesSection, ProcessSection,
                         GallerySection, AboutSection, FAQSection, ContactSection,
                         Footer, Link, Arrow
src/lib/asset.js         Antepone import.meta.env.BASE_URL ai percorsi delle immagini
src/index.css            Direttive Tailwind + variabili e classi dei componenti
public/img/              Immagini segnaposto
public/favicon.svg       Favicon
public/robots.txt        Sitemap assoluta, /api/ e /admin/ chiusi
public/sitemap.xml       Solo le pagine pubbliche
tests/site.test.mjs      Test su sitemap, canonical, robots, entry Vite, file statici
vite.config.js           React plugin, porta 8788, base Pages, input multipli
tailwind.config.js       Tema (colori, font)
postcss.config.js        Tailwind + Autoprefixer
.github/workflows/pages.yml   npm test + build Vite + deploy dist su GitHub Pages
DOMANDE-CLIENTE.md       Domande per il meeting con il cliente
DOMANDE-CLIENTE-stampa.html   Stessa traccia, formato A4 da stampare
DOMANDE-CLIENTE-stampa.pdf    PDF A4 da stampare (generato dall'HTML)
```

## Decisioni registrate

- **D0** — Dove va il progetto: da ora ogni progetto nuovo nasce in `/Users/luigi/Desktop/Progetti/<nome-progetto>/`. Questo progetto è stato creato prima della regola e poi spostato lì il 12/12/2026. Regola scritta nella skill `new-client-project`.

- **D1** — Dominio non scelto: canonical, `og:url`, sitemap e `robots.txt` usano `https://tendedasole.it`. Al momento della scelta vanno cambiati in tutti e quattro i file.
- **D2** — Il form contatti è grafico. Invia a `/api/contatti` e il JavaScript mostra un avviso di bozza. Prima di pubblicare serve un piccolo backend con invio email o un servizio esterno.
- **D3** — Cache: niente `?v=`. In build Vite aggiunge un hash ai bundle di `src/`; i file in `public/` restano senza hash. In sviluppo basta ricaricare.
- **D4** — Immagini generate per la bozza, non foto reali. Vanno sostituite con le foto del cliente prima della pubblicazione.
- **D5** — JSON-LD con soli dati certi: nome e URL. Niente telefono, indirizzo o orari inventati.

- **D6** — Niente Cloudflare. L'anteprima per il cliente è su GitHub Pages, pubblicata dalla action `pages.yml`. La action blocca i motori di ricerca con `robots.txt` `Disallow: /`. Il passaggio online si decide dopo il meeting.
- **D8** — Il repository è pubblico: GitHub Pages su un repository privato richiede un piano a pagamento. Pages va attivato una volta (`build_type: workflow`), non dalla action: `configure-pages` non riesce a creare il sito con il token della action.
- **D7** — Nel codice i link interni sono relativi (`#servizi`, `./`, `privacy/`); le immagini usano `asset()` con `import.meta.env.BASE_URL`. In locale la base è `/`, su GitHub Actions è `/tende-da-sole/`. Canonical, `og:url`, sitemap e `robots.txt` restano assoluti sul dominio del cliente.

- **D9** — Stack: React 18 + Vite 5 + Tailwind CSS 3. Design editoriale: font Instrument Serif + Instrument Sans, palette osso/inchiostro/ruggine/verde bosco, angoli netti, numerazione delle sezioni.
- **D10** — Prima di ogni verifica o certificazione si mostra SEMPRE l'anteprima locale su `http://127.0.0.1:8788` (`npm run dev`).
- **D11** — Prima di consegnare: eseguire tutti i test e completarli, controllare tutte le sezioni (desktop e mobile) e sistemare subito ogni problema nel codice locale, su GitHub (commit + push) e online (action Pages).

## Cose aperte

Vedi `DOMANDE-CLIENTE.md`. Le più urgenti: dati legali, foto reali, dominio, destinatario dei lead, zona servita.
