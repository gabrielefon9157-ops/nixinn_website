# SOP — Creazione siti vetrina "clean & elegant" (B2B / Tech / Startup)

**Standard Operating Procedure** per produrre landing/siti vetrina one-page puliti, eleganti e
professionali con animazioni a scorrimento d'impatto ma sobrie.

> Questa SOP è il "manuale di montaggio" del [TEMPLATE](TEMPLATE_SITO/) allegato.
> Il sito Nixinn (`index.html` + `styles.css` + `script.js`) è l'implementazione di riferimento.

---

## 0. Quando usare questa SOP

Usala per: landing aziendali, siti vetrina di startup/PMI, pagine prodotto, profili agenzia.
Risultato atteso: **one-page** con header sticky, hero, fascia statistiche, sezioni a griglia,
form di contatto, footer. Estetica: molto spazio bianco, tipografia forte, 2 colori brand,
immagini editoriali con angoli arrotondati, micro-animazioni allo scroll.

**Tempo stimato:** 2–4 ore con il template; 1 giorno partendo da zero.

---

## 1. Raccolta materiali (PREREQUISITI)

Prima di scrivere codice, raccogli in una cartella `PREREQUISITI/`:

| Voce | Dettaglio |
|---|---|
| **Logo** | Versione a colori + versione bianca (SVG preferito, PNG ad alta risoluzione come fallback). |
| **Palette** | 1 colore primario (scuro/brand), 1 colore accento (vivace), + neutri. |
| **Font** | 1 famiglia (max 2). Per look pulito: Montserrat, Inter, Poppins, Manrope. |
| **Testi** | Tutti i contenuti definitivi per sezione (no lorem ipsum in consegna). |
| **Logo partner** | In `.webp`/`.png`, sfondo trasparente. |
| **Riferimenti visivi** | 2–4 screenshot di siti che piacciono al cliente (mood/direzione). |
| **Dati di contatto** | Email, indirizzo, social, P.IVA, ragione sociale (footer legale). |

Salva la palette esatta. Esempio Nixinn: navy `#152756`, cyan `#00BDFF`.

---

## 2. Struttura file

```
PROGETTO/
├── index.html          # markup + attributi animazione
├── styles.css          # design system + componenti + animazioni
├── script.js           # interazioni (reveal, tabs, form, scroll)
├── assets/             # logo, immagini locali, loghi partner
└── PREREQUISITI/        # materiali grezzi (non pubblicati)
```

Mantieni HTML/CSS/JS separati. Nessun framework necessario: vanilla è più che sufficiente e
veloce da caricare.

---

## 3. Design system (fai SEMPRE questo per primo)

Definisci i token in `:root` di `styles.css`. **Non usare colori "magici" sparsi nel CSS.**

```css
:root {
    --brand:        #152756;  /* primario scuro      */
    --brand-light:  #1e3674;
    --brand-dark:   #0f1c3f;
    --accent:       #00BDFF;  /* accento vivace      */
    --accent-hover: #00a4e0;
    --bg-light:     #f5f7fd;
    --border-color: #dbe2f4;

    --text-primary:   #152756;
    --text-secondary: rgba(21, 39, 86, 0.8);
    --text-muted:     rgba(21, 39, 86, 0.6);

    --radius-pill: 9999px;
    --radius-sm:   8px;
    --radius-img:  16px;       /* angoli immagini    */
    --transition:  all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    --ease-reveal: cubic-bezier(0.16, 1, 0.3, 1);
    --container:   1120px;
}
```

**Regola d'oro estetica:** per restare "clean & elegant"
- Massimo **2 colori** + neutri.
- Niente ombre pesanti: usa bordi sottili (`1px var(--border-color)`) e tanto spazio.
- `letter-spacing: -0.03em` sui titoli (look moderno e compatto).
- Una sola famiglia di font con pesi 400/600/700/800.
- Angoli arrotondati coerenti SOLO sulle immagini e sui bottoni (pill).

---

## 4. Sequenza delle sezioni (one-page)

Ordine consigliato (= ordine del template):

1. **Header sticky** + nav + CTA + menu mobile (hamburger → drawer).
2. **Scroll progress bar** (filo sottile in cima, gradiente brand→accento).
3. **Hero** — eyebrow + H1 + paragrafo + 2 CTA + visual a destra, con **rete neurale
   animata** come sfondo (vedi §5.4) e un glow radiale d'accento.
4. **Stats strip** — 3/4 numeri chiave con contatori animati. *Usa solo dati veri/derivabili.*
5. **Banner** — domanda forte + CTA, sfondo immagine con overlay scuro.
6. **Cosa facciamo** — griglia 3 card immagine + sezione a tab.
7. **Chi siamo** — split 2 colonne (testo / immagine + "perché noi").
8. **Valori** — griglia 3×2 numerata, borderless.
9. **Partner** — riga loghi in grayscale, colore all'hover.
10. **Contatti** — split info + form validato.
11. **Footer** — logo, link utili, policy, riga legale.

> Non tutte servono sempre. Mantieni l'ordine: problema → soluzione → prova → azione.

---

## 5. Sistema di animazioni a scorrimento (il cuore)

Il template usa un motore **generico guidato da attributi**: niente JS per ogni elemento.

### 5.1 Markup
Aggiungi a qualunque elemento da animare:

```html
<h2 data-reveal="up" data-reveal-delay="90">Titolo</h2>
```

- `data-reveal`: `up` (default) · `down` · `left` · `right` · `scale` · `blur`
- `data-reveal-delay`: ritardo in ms (per orchestrare l'entrata).

Per griglie/liste, metti `data-stagger="120"` sul **contenitore** e `data-reveal` sui figli:
il JS assegna automaticamente i ritardi incrementali (0, 120, 240, …).

```html
<div class="values-grid" data-stagger="100">
    <div class="value-item" data-reveal="up">…</div>
    <div class="value-item" data-reveal="up">…</div>
</div>
```

### 5.2 Come renderle "più strong" senza sporcare
- **Distanza di entrata** 40–56px (più della media → entrata più decisa).
- **Easing** sempre `cubic-bezier(0.16, 1, 0.3, 1)` (parte veloce, frena dolce = elegante).
- **Durata** 0.8–0.9s. Sotto 0.5s sembra nervoso, sopra 1.1s sembra lento.
- **Varietà controllata:** `left/right` per gli split, `up` per le griglie, `blur` per gli hero.
- **Stagger** 90–140ms: dà ritmo senza far aspettare.
- **Una sola animazione per elemento.** Mai combinare reveal + parallax sullo **stesso** nodo
  (si contendono `transform` → glitch). Se serve parallax, mettilo su un elemento diverso.

### 5.3 Extra inclusi nel motore (`script.js`)
- **Scroll progress bar** in cima.
- **Header `.scrolled`**: ombra + leggera compattazione dopo 20px.
- **Scroll spy**: evidenzia la voce di nav della sezione corrente.
- **Counter animati** (easeOutCubic) quando la stats strip entra in viewport.
- **`IntersectionObserver`** con `unobserve` (anima una volta sola → performante).
- Tutto throttlato con `requestAnimationFrame` su evento `scroll` `{ passive: true }`.

### 5.4 Rete neurale animata del hero (canvas)
Sfondo "AI" originale e on-brand: un `<canvas class="hero-neural">` dentro `.hero-section`
disegna nodi che si muovono lentamente e si **collegano con linee che pulsano**.

- **Colori brand:** nodi nel colore primario, connessioni nel colore accento (presi dai token,
  espressi in RGB nel JS: `NODE` e `LINK`).
- **Linee pulsanti:** ogni nodo ha una `phase` casuale; l'alpha di ogni connessione oscilla
  con `0.55 + 0.45·sin(t + faseA + faseB)` → effetto "segnali che viaggiano", non uniforme.
- **Leggibilità garantita (regola d'oro):** il canvas sta **dietro** ai contenuti (`z-index:0`,
  `.hero-container` a `z-index:1`) ed è **mascherato in CSS** così sfuma dove c'è il testo:
  ```css
  .hero-neural {
      position:absolute; inset:0; z-index:0; pointer-events:none;
      -webkit-mask-image: linear-gradient(100deg, transparent 0%, transparent 30%, rgba(0,0,0,.55) 54%, #000 80%);
              mask-image: linear-gradient(100deg, transparent 0%, transparent 30%, rgba(0,0,0,.55) 54%, #000 80%);
  }
  /* su mobile (layout in colonna) la maschera diventa verticale e più tenue */
  ```
- **Performante:** `requestAnimationFrame`, ~22–54 nodi in base alla larghezza, gestione
  `devicePixelRatio` (nitido su retina), resize con debounce, re-init su `load` (reflow font),
  e **pausa automatica** quando il hero esce dal viewport (`IntersectionObserver`).
- **Reduced motion:** con `prefers-reduced-motion` disegna un singolo fotogramma statico (nessuna
  pulsazione né movimento).
- **Manopole di regolazione** (in `initHeroNeural`): velocità pulse `t += 0.035`; luminosità
  linee = fattore `0.45`; glow nodi = `0.2 + 0.16`; densità = `nodeCount()`; distanza di
  connessione = `LINK_DIST`. Per liberare più area di testo, sposta il `30%` della maschera a `40%`.

### 5.5 Accessibilità (obbligatoria)
Includi sempre il blocco `@media (prefers-reduced-motion: reduce)` che azzera transizioni e
mostra i contenuti subito. Mai animazioni infinite aggressive.

---

## 6. Immagini (linee guida)

Obiettivo: immagini **pertinenti, autoesplicative, professionali ed eleganti**.

- **Soggetto = significato della sezione.** Es.: FP&A → dashboard finanziaria; ERP → tech/circuiti;
  BPMS/processi → team al lavoro; "Chi siamo" → ufficio/persone reali.
- **Coerenza cromatica = trattamento DUOTONE (consigliato).** Invece di lasciare le foto "stock"
  così come sono, desaturale e tingile con la palette brand: l'intero sito sembra disegnato, non
  assemblato. Tecnica usata nel progetto Nixinn:
  ```css
  .media img { filter: grayscale(100%) contrast(1.05) brightness(1.12); }
  .media::before { /* tinta brand moltiplicata sulla foto desaturata */
      content:''; position:absolute; inset:0;
      background: linear-gradient(150deg, rgba(0,189,255,0.42) 0%, rgba(21,39,86,0.82) 78%);
      mix-blend-mode: multiply;
  }
  /* all'hover la foto "si accende": torna a colori e la tinta si alleggerisce */
  .item:hover .media img { filter: grayscale(0%) brightness(1); }
  .item:hover .media::before { opacity: 0.72; }
  ```
- **Niente "soliti bordi"/box arrotondati.** Per un look originale ed editoriale: immagini a
  filo (radius 0), con dettagli brand al posto della cornice — es. un **numero indice
  sovradimensionato** sovrapposto e una **keyline cyan** che si estende all'hover (vedi
  `.media-index` e `.solution-media::after`). Coerente, elegante, riconoscibile.
- `object-fit: cover` + leggero zoom all'hover (`scale(1.08–1.1)`), transizioni lente (0.8–0.9s).
- **Sfondi immagine** (banner): sempre con overlay del colore brand (opacità 0.85–0.92) per
  garantire leggibilità del testo bianco.
- **Performance:** `loading="lazy"` su tutte le immagini sotto la piega; dimensioni adeguate
  (larghezza ~900px per le card, ~1600px per i full-width).
- **Fallback obbligatorio:** `onerror="this.classList.add('img-failed')"` + contenitore con
  `background: linear-gradient(135deg, var(--brand), var(--accent))`. Se l'immagine non carica,
  resta uno sfondo brand elegante invece di un'icona rotta.
- **Fonti:** asset locali in `assets/` (più affidabili) oppure CDN stock (es. Unsplash
  `images.unsplash.com/photo-…?auto=format&fit=crop&w=900&q=80`). Verifica sempre i diritti d'uso.

---

## 7. Componenti interattivi (già nel template)

- **Menu mobile:** hamburger anima in "X", drawer scende, si chiude al click su un link.
- **Tabs:** `role="tablist"`/`tab`/`tabpanel`, `aria-selected`, pannelli con `hidden`.
- **Form contatti:** validazione lato client (campi richiesti, regex email, consenso privacy),
  feedback `aria-live`. ⚠️ Collega un backend reale (Formspree, EmailJS, endpoint proprio) prima
  della consegna: il template **simula** solo l'invio.
- **Smooth scroll** sui link àncora `#`.

---

## 8. Checklist di qualità (prima della consegna)

**Contenuti**
- [ ] Zero testo placeholder; testi e dati legali del footer corretti.
- [ ] `<title>` e `<meta name="description">` compilati per la SEO.
- [ ] `alt` descrittivo su ogni immagine informativa; `alt=""` sulle decorative.

**Design**
- [ ] Solo token del design system (nessun colore hardcoded sparso).
- [ ] Contrasto testo/sfondo ≥ 4.5:1.
- [ ] Coerenza di spaziature (padding sezioni ~80px desktop).

**Animazioni**
- [ ] Ogni sezione ha reveal; griglie con stagger.
- [ ] Nessun elemento con reveal + parallax insieme.
- [ ] `prefers-reduced-motion` funziona (testato).
- [ ] Counter partono e si fermano sul valore esatto.

**Tecnica / Responsive**
- [ ] Test a 1440 / 992 / 768 / 375 px.
- [ ] Menu mobile apre/chiude correttamente.
- [ ] Form valida e mostra feedback; backend collegato.
- [ ] Immagini con `loading="lazy"` e fallback testato (simula errore URL).
- [ ] Console del browser senza errori.
- [ ] Lighthouse: Performance/Best Practices/SEO/Accessibility ≥ 90.

---

## 9. Procedura rapida con il template (riepilogo operativo)

1. Copia la cartella `TEMPLATE_SITO/` e rinominala col nome del progetto.
2. In `template.css` aggiorna i token `:root` (palette, font, raggi).
3. In `template.html`: sostituisci logo, testi, immagini e i segnaposto `{{…}}`.
4. Aggiungi/togli sezioni mantenendo `data-reveal` / `data-stagger`.
5. Collega il form a un servizio reale.
6. Esegui la checklist del §8.
7. Pubblica (qualsiasi hosting statico: Netlify, Vercel, GitHub Pages, hosting tradizionale).

---

*Versione 1.0 — basata sul progetto Nixinn. Aggiorna questa SOP ad ogni nuovo apprendimento.*
