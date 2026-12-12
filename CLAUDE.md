# CLAUDE — Tende da Sole

## Stato

Bozza da mostrare al cliente. Primo commit locale fatto, nessun push.
Nessun meeting con il cliente: i contenuti sono segnaposto.

## Dati confermati

| Voce | Valore |
| --- | --- |
| Brand | Tende da sole (nome provvisorio) |
| Dominio | Nessuno. Segnaposto: `https://tendedasole.it` |
| Stack | Sito statico su Cloudflare Pages. Nessun backend. |
| Form / admin | Solo form contatti, non ancora collegato |
| Deploy | `scripts/deploy.sh` + GitHub Actions |

## Architettura

```
index.html            Home: servizi, processo, realizzazioni, contatti
privacy/index.html    Privacy policy con segnaposto legali evidenziati
assets/css/style.css  Tutto lo stile
assets/js/main.js     Menu mobile, anno del footer, blocco del form in bozza
assets/img/           Immagini segnaposto generate
robots.txt            Sitemap assoluta, /api/ e /admin/ chiusi
sitemap.xml           Solo le pagine pubbliche
tests/site.test.mjs   Test su sitemap, canonical, cache, robots
DOMANDE-CLIENTE.md    Domande per il meeting con il cliente
DOMANDE-CLIENTE-stampa.html   Stessa traccia, formato A4 da stampare
DOMANDE-CLIENTE-stampa.pdf    PDF A4 da stampare (generato dall'HTML)
```

## Decisioni registrate

- **D0** — Dove va il progetto: da ora ogni progetto nuovo nasce in `/Users/luigi/Desktop/Progetti/<nome-progetto>/`. Questo progetto è stato creato prima della regola e poi spostato lì il 12/12/2026. Regola scritta nella skill `new-client-project`.

- **D1** — Dominio non scelto: canonical, `og:url`, sitemap e `robots.txt` usano `https://tendedasole.it`. Al momento della scelta vanno cambiati in tutti e quattro i file.
- **D2** — Il form contatti è grafico. Invia a `/api/contatti` e il JavaScript mostra un avviso di bozza. Prima di pubblicare serve una Function Pages con invio email o un servizio esterno.
- **D3** — Cache: `assets/css/style.css` e `assets/js/main.js` con `?v=20261212-1`.
- **D4** — Immagini generate per la bozza, non foto reali. Vanno sostituite con le foto del cliente prima della pubblicazione.
- **D5** — JSON-LD con soli dati certi: nome e URL. Niente telefono, indirizzo o orari inventati.

## Cose aperte

Vedi `DOMANDE-CLIENTE.md`. Le più urgenti: dati legali, foto reali, dominio, destinatario dei lead, zona servita.
