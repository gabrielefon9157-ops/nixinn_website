# TEMPLATE_SITO — Boilerplate sito vetrina "clean & elegant"

Template riutilizzabile (HTML + CSS + JS, vanilla) per landing/siti vetrina B2B/tech/startup.
Le istruzioni operative complete sono nella **[SOP](../SOP_SITO_VETRINA.md)**.

## File
| File | Cosa contiene |
|---|---|
| `template.html` | Struttura one-page con segnaposto `{{...}}` e commenti per sezione (incl. `<canvas class="hero-neural">`). |
| `template.css`  | Design system (token in `:root`), componenti, immagini duotone, animazioni, responsive, reduced-motion. |
| `template.js`   | Motore: reveal+stagger, contatori, progress bar, header scrolled, scroll spy, tabs, menu mobile, form, rete neurale del hero. |

## Avvio rapido (5 passi)
1. **Copia** questa cartella e rinominala col nome del progetto.
2. **Colori/font:** modifica i token in `:root` dentro `template.css` (`--brand`, `--accent`, `--font`).
3. **Contenuti:** sostituisci tutti i `{{SEGNAPOSTO}}` in `template.html`; metti logo e immagini in `assets/`.
4. **Form:** collega un backend reale (Formspree/EmailJS/endpoint). Vedi il TODO in `template.js`.
5. **Verifica:** esegui la checklist nel §8 della SOP, poi pubblica su hosting statico.

## Sistema di animazioni (promemoria)
- Elemento singolo: `data-reveal="up|down|left|right|scale|blur"` + opzionale `data-reveal-delay="ms"`.
- Liste/griglie: `data-stagger="120"` sul contenitore → i figli con `data-reveal` ricevono ritardi automatici.
- Contatori: `<span class="stat-num" data-count="20" data-suffix="+">0</span>`.
- ⚠️ Mai `data-reveal` + parallax sullo stesso elemento.

## Immagini duotone (no "soliti bordi")
- Foto desaturate + tinta brand moltiplicata (`mix-blend-mode: multiply`) → tutte coerenti con la palette.
- Look editoriale senza box arrotondati: numero indice sovrapposto (`.media-index`) + keyline accento che si estende all'hover. All'hover l'immagine torna a colori. Dettagli in `template.css` (`.solution-media`, `.wc-media`) e §6 della SOP.

## Rete neurale del hero
- `<canvas class="hero-neural">` con nodi nei colori brand e **linee che pulsano**; sta dietro al contenuto ed è **mascherato in CSS** per non ridurre la leggibilità del testo.
- Si mette in pausa fuori viewport, gestisce retina/resize e rispetta `prefers-reduced-motion` (fotogramma statico).
- Regolazioni in `initHeroNeural` (`template.js`): pulse `t += 0.035`, luminosità linee `0.45`, glow nodi `0.2 + 0.16`, densità `nodeCount()`, distanza `LINK_DIST`. Dettagli in §5.4 della SOP.

## Note
- Nessuna dipendenza/build: apri `template.html` nel browser e funziona.
- Le immagini hanno `onerror` con fallback a gradiente brand: niente icone rotte.
- Rispetta `prefers-reduced-motion` per l'accessibilità.
