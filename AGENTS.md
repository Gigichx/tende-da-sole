# AGENTS — Tende da Sole

Sito vetrina per un'azienda di tende da sole. Stato attuale: **bozza**.
Tutti i contenuti sono segnaposto, in attesa del meeting con il cliente.

## Documenti da leggere prima di lavorare

1. `CLAUDE.md` — stato, dati confermati, architettura, decisioni.
2. `DOMANDE-CLIENTE.md` — cosa chiedere al cliente, cosa manca.
3. `.agents/skills/new-client-project/SKILL.md` della cartella starter — regole del progetto.

## Stile di risposta

- Scrivi in italiano, breve e diretto. Frasi corte.
- Non inventare dati del cliente: ragione sociale, P.IVA, telefono, anni di attività e numeri sono segnaposto.
- Ogni segnaposto da completare va marcato nel codice con `SEGNAPOSTO` e, se visibile, con `<mark class="todo">`.

## Anteprima locale

```bash
cd tende-da-sole
npm run dev            # http://127.0.0.1:8788
```

Non usare l'anteprima di Freebuff per le verifiche.

## Cache

CSS e JavaScript si richiedono con `?v=YYYYMMDD-N`, lo stesso valore in tutte le pagine.
Alza `N` a ogni modifica di `assets/css/style.css` o `assets/js/main.js`.

## Segreti

Mai in chat, mai nel repository. Solo in `.dev.vars` (locale, ignorato da git) o nei secret di GitHub.

## Anteprima online

GitHub Pages pubblica il sito a ogni push su `main`, con la action `.github/workflows/pages.yml`.
L'indirizzo è `https://gigichx.github.io/tende-da-sole/`.

Regole:

- Niente Cloudflare in questa fase: non creare `wrangler.toml`, non usare token Cloudflare.
- I link nel sito sono relativi, perché l'anteprima vive in una sottocartella.
- La action sostituisce `robots.txt` con `Disallow: /`: l'anteprima non si indicizza.
- Le esclusioni di pubblicazione sono in `.github/workflows/pages.yml`: prima si aggiorna il modello in `.agents/skills/new-client-project/assets/pages.yml`, poi si copia.

## Limiti attuali

- Il form contatti **non invia** nulla: è solo grafica. Serve un piccolo backend o un servizio esterno.
- Il dominio `https://tendedasole.it` è un segnaposto in canonical, `og:url`, sitemap e `robots.txt`.
