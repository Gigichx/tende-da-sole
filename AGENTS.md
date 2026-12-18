# AGENTS — Tende da Sole

Sito vetrina per un'azienda di tende da sole. Stato attuale: **bozza**.
Tutti i contenuti sono segnaposto, in attesa del meeting con il cliente.

## Documenti da leggere prima di lavorare

1. `CLAUDE.md` — stato, dati confermati, architettura, decisioni.
2. `DOMANDE-CLIENTE.md` — cosa chiedere al cliente, cosa manca.

## Stile di risposta

- Scrivi in italiano, breve e diretto. Frasi corte.
- Non inventare dati del cliente: ragione sociale, P.IVA, telefono, anni di attività e numeri sono segnaposto.
- Ogni segnaposto da completare va marcato nel codice con `SEGNAPOSTO` e, se visibile, con `<mark className="todo">`.

## Stack

- React 18 + Vite 5 + Tailwind CSS 3.
- `index.html` è l'entry di Vite; l'app parte da `src/main.jsx` → `src/App.jsx`.
- Componenti in `src/components/`. Stili in `src/index.css` (direttive Tailwind + classi componenti).
- File statici in `public/` (`img/`, `favicon.svg`, `robots.txt`, `sitemap.xml`): Vite li copia in build alla radice.
- Immagini nel codice: usare `asset()` da `src/lib/asset.js` (antepone `BASE_URL`).

## Anteprima locale

```bash
cd /Users/luigi/Desktop/Progetti/tende-da-sole
npm run dev            # Vite su http://127.0.0.1:8788
```

- Mostrare SEMPRE l'anteprima locale su http://127.0.0.1:8788 prima di qualsiasi verifica o certificazione.
- Non usare l'anteprima di Freebuff per le verifiche.

## Controlli obbligatori

Prima di consegnare o dichiarare finito un lavoro:

1. Esegui tutti i test (`npm test`) e completali. Se falliscono, correggi il codice.
2. Esegui `npm run build` e controlla che non ci siano errori.
3. Controlla tutte le sezioni del sito nell'anteprima locale (desktop e mobile).
4. Se trovi qualcosa che non va, sistemalo subito: nel codice locale (Mac), nel repository GitHub (commit + push) e online (action Pages).
5. Verifica che l'anteprima online risponda dopo il push.

## Cache

Niente `?v=`: in build Vite aggiunge un hash ai bundle di `src/`. I file in `public/` restano senza hash. In sviluppo basta ricaricare la pagina.

## Segreti

Mai in chat, mai nel repository. Solo in `.dev.vars` (locale, ignorato da git) o nei secret di GitHub.

## Anteprima online

GitHub Pages pubblica il sito a ogni push su `main`, con la action `.github/workflows/pages.yml` (build Vite → `dist/`).
L'indirizzo è `https://gigichx.github.io/tende-da-sole/`.

Regole:

- Niente Cloudflare in questa fase: non creare `wrangler.toml`, non usare token Cloudflare.
- La action esegue `npm test` e `npm run build` prima di pubblicare `dist/`.
- Su GitHub Actions `vite.config.js` usa `base: '/tende-da-sole/'` (rileva `GITHUB_ACTIONS`). In locale `base` è `/`.
- Nel codice i percorsi delle immagini usano `asset()` da `src/lib/asset.js`.
- La action sostituisce `dist/robots.txt` con `Disallow: /`: l'anteprima non si indicizza.
- La action pubblica solo `dist/`: quello che non è in `public/` o importato dal codice non finisce online (DOMANDE-CLIENTE*, docs, test restano fuori).

## Limiti attuali

- Il form contatti **non invia** nulla: è solo grafica. Serve un piccolo backend o un servizio esterno.
- Il dominio `https://tendedasole.it` è un segnaposto in canonical, `og:url`, sitemap e `robots.txt`.
