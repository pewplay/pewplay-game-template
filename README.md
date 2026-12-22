# PewPlay Game Template

Punto di partenza per creare un gioco su [PewPlay](https://www.pewplay.com). HTML/CSS/JS puri: niente build, niente dipendenze. Il gioco è **indipendente**: funziona aprendo `index.html`, dentro PewPlay o su qualunque altro sito.

Ogni gioco creato da qui si gioca su **`https://www.pewplay.com/<nome-repo>/`**. Metti questo link in cima al README del gioco e nel campo *Website* del repo (*About → ⚙︎ → Website*): aiuta chi arriva da GitHub a trovare il gioco e rafforza il sito su Google.

```markdown
# Nome del gioco

▶ **[Play Nome del gioco on PewPlay](https://www.pewplay.com/nome-repo/)** — free, in your browser, no download.
```

## Branch

| Branch | Dove finisce |
|---|---|
| `preview` | sito di anteprima (`preview.<progetto>.pages.dev`) |
| `main` | sito pubblico (`www.pewplay.com`) |

Si lavora su `preview`, si controlla l'anteprima, poi si fa il merge in `main`.

## Creare un nuovo gioco

1. Su GitHub: **Use this template → Create a new repository** nell'organizzazione PewPlay.
   Il nome del repo diventa l'indirizzo: `space-invaders` → `pewplay.com/space-invaders/`. Usa solo **minuscole**, numeri e trattini.
2. Clona e crea il branch di lavoro:
   ```bash
   git checkout -b preview
   ```
3. In `game.js` cambia `GAME_ID` con il nome del repo, poi sviluppa (apri `index.html` nel browser per provarlo).
4. Compila `game.json` e sostituisci `preview.png`.
5. `git push -u origin preview` → il gioco compare sul **sito di anteprima**. Il link diretto è nel riepilogo della GitHub Action (tab *Actions → PewPlay*).
6. Quando è pronto: togli `"draft": true` da `game.json`, fai il merge di `preview` in `main` (pull request o `git merge`) e push → online su pewplay.com.

> Il template parte con `"draft": true` perché, alla creazione del repo, il codice demo finisce subito su `main`: così non va sul sito pubblico per sbaglio.

## Creare un gioco con un'AI

In questo repo c'è [`PROMPT-AI.md`](PROMPT-AI.md), un prompt pronto per farsi creare un gioco completo da un'AI che può eseguire codice e creare file:
1. apri una chat nuova e allega lo zip di questo template;
2. incolla il prompt e compila la riga **GIOCO DA FARE**;
3. ricevi uno zip `pewplay-<slug>.zip` che contiene `pewplay-adapted-games/<slug>/`, già controllato con `check-game.js`.

Lo zip si pubblica con gli script dell'organizzazione: prima sul sito di anteprima, poi, quando va bene, sul sito pubblico. In alternativa crei il repo dal template (vedi sopra) e ci copi dentro i file della cartella.

Il prompt è generico, quindi va bene per qualunque gioco. Contiene le stesse regole di questa pagina più quelle di qualità (responsive, touch, immagini, controlli finali). Se cambi le regole qui, aggiornalo.

## Aggiornare un gioco già online

```bash
git checkout preview
git merge main          # se serve, per ripartire dall'ultima versione pubblicata
# ...modifiche...
git push                # aggiorna SOLO il sito di anteprima
```
Quando va bene, merge di `preview` in `main`: si aggiorna il sito pubblico.

## File

```
├── index.html          ← punto di ingresso (obbligatorio)
├── game.js             ← logica del gioco
├── style.css           ← stili
├── game.json           ← testi e impostazioni della pagina del gioco (vedi sotto)
├── preview.png         ← icona quadrata 512×512: card in home, categorie, giochi correlati
├── cover.png           ← copertina quadrata 1280×1280 (artwork, soggetto intero, niente testo); preview.png stessa artwork 512×512
├── screenshots/        ← 2–4 screenshot 1280×720: galleria nella pagina del gioco
│   ├── 1.png
│   └── 2.png
├── og.png              ← (facoltativa) immagine per i link condivisi 1200×630; se manca viene generata
├── ui/                 ← interfaccia comune: pewplay-ui.css + pewplay-theme.js (vedi sotto)
├── multiplayer/        ← (facoltativa) online con codice o partita pubblica, vedi multiplayer/README.md
├── LICENSE             ← MIT per il codice
├── LICENSE-ASSETS      ← CC BY 4.0 per immagini, suoni e testi originali
├── CREDITS.md          ← come citare il gioco + elenco dei file di terzi
├── PROMPT-AI.md        ← prompt per farsi creare un gioco da un'AI (non viene pubblicato)
└── .github/workflows/pewplay.yml  ← collegamento a PewPlay, non toccarlo
```

Le immagini vengono ottimizzate dal sito (AVIF/WebP in più dimensioni): puoi caricarle in PNG o JPG senza preoccuparti del peso. `cover.png` e la cartella `screenshots/` non finiscono dentro il gioco pubblicato.

## `game.json`

Il file completo di esempio è `game.json` di questo template. Ogni campo compare in un punto preciso della pagina del gioco:

| Campo | Dove si vede | Consigli |
|---|---|---|
| `title` | titolo della pagina, card, risultati Google | 2–4 parole |
| `seoTitle` | solo il titolo su Google (il sito aggiunge " \| PewPlay") | **30–50 caratteri**: nome del gioco + parole che la gente cerca davvero. Facoltativo |
| `description` | sotto il titolo, risultati Google, link condivisi | **120–155 caratteri**, con il nome del gioco all'inizio, "free" e "online" o "browser" |
| `about` | sezione "About …" | 1–3 paragrafi (separa i paragrafi con `\n\n`). **È il testo più importante per Google**: scrivi cosa rende il gioco divertente, le modalità, i livelli. Niente fullscreen, ping o tema: vanno in `controls`, `tips` o `faq` |
| `howToPlay` | sezione "How to play" e pulsante **?** nella barra del gioco | 80–150 parole in 2 paragrafi: obiettivo e regole, poi vittoria, punteggio e modalità. Nome del gioco nella prima frase |
| `controls` | tabella "Controls" e pulsante **?** | `{ "input": "Space", "action": "Jump" }` |
| `tips` | elenco "Tips" | 2–5 consigli, una frase ciascuno |
| `faq` | domande e risposte in fondo alla pagina | 5–7 domande scritte come si cercano su Google ("How do you win at …?"), risposte di 20–55 parole |
| `category` | pagina di categoria (`/puzzle-games/`…), filtri in home, breadcrumb | Una sola, meglio se standard: `Action`, `Arcade`, `Board`, `Card`, `Casual`, `Educational`, `Puzzle`, `Racing`, `Sports`, `Strategy`, `Word`, `Other`. Maiuscole e plurali non contano (`puzzle`, `Puzzles` → `Puzzle`). Una categoria nuova funziona, ma la sua pagina ha un testo generico: per darle un testo suo aggiungila in `src/strings.js` (`CATEGORY_INFO`) del repo `pewplay` |
| `tags` | etichette, ricerca del sito | 3–6 parole chiave |
| `author` | "By …" in fondo alla scheda | |
| `playMode` | etichetta giocatori | `SinglePlayer`, `MultiPlayer`, `Both` |
| `orientation` | avviso "ruota il dispositivo" su mobile | `any`, `landscape`, `portrait` |
| `cover` | copertina (default: `cover.png`) | quadrata 1280×1280, soggetto intero centrato, niente testo; `preview.png` stessa artwork 512×512 |
| `screenshots` | galleria (default: tutte le immagini in `screenshots/`) | max 8, consigliati 2–4 |
| `featured` | il gioco compare tra i primi nella lista della home | `true` per pochi giochi di punta |
| `added` | badge "New" per 30 giorni, ordine in home | `AAAA-MM-GG` |
| `draft` | `true` = mai sul sito pubblico | toglilo quando fai il merge in `main` |
| `exclude` | file da non pubblicare | es. `["docs", "*.psd"]` |

Tutti i testi vanno in **inglese**. Solo `title` è davvero necessario; gli altri campi sono facoltativi ma ogni campo compilato rende la pagina più ricca per i giocatori e per Google. `npm run check` (o la GitHub Action) ti dice quali mancano.

Con `"$schema"` in cima, VS Code suggerisce i campi e segnala gli errori mentre scrivi.

### Come fare copertina e screenshot
- **Screenshot**: gioca, premi il tasto per lo screenshot della finestra del browser (o usa gli strumenti per sviluppatori → "Capture screenshot") con la finestra a 1280×720.
- **Copertina**: uno screenshot bello del gioco in azione va benissimo; meglio ancora un'immagine disegnata con i personaggi/elementi del gioco. Evita testo piccolo: il titolo lo aggiunge già il sito.

## Interfaccia e grafica (uguale per tutti i giochi)

Tutti i giochi devono sembrare parte di PewPlay: puliti, chiari, con lo stesso menu e lo stesso tema chiaro/scuro del sito. **Esempio completo da copiare: [`air-hockey`](https://github.com/pewplay/air-hockey) (branch `preview`).**

1. **Copia la cartella `ui/`** e caricala in `<head>` in quest'ordine:
   ```html
   <script src="ui/pewplay-theme.js"></script>      <!-- tema chiaro/scuro come il sito -->
   <link rel="stylesheet" href="ui/pewplay-ui.css">
   <link rel="stylesheet" href="style.css">
   <link rel="stylesheet" href="ui/pewplay-punteggi.css">  <!-- DOPO style.css: punteggi leggibili e comandi in alto uguali per tutti -->
   ```
2. **Tema chiaro e scuro.** `pewplay-theme.js` mette `<html data-theme="light|dark">` seguendo il tema del sito (anche quando lo si cambia col pulsante sole/luna) o, a gioco aperto da solo, quello del sistema. Nel CSS usa solo le variabili `--pp-*` (`--pp-bg`, `--pp-panel`, `--pp-text`…). Nel canvas tieni due palette e cambiala sull'evento `window` `pewplay-theme` (`PewPlayTheme.get()` dice il tema attuale).
3. **Schermata iniziale** (`pp-start`): icona del gioco (SVG disegnato, 64 px), titolo, una frase; poi **una scheda per ogni modo di giocare** (`pp-mode`: disegnino SVG 16:9 `pp-mode-art`, titolo, una frase, eventuali opzioni con `pp-seg`, **un** pulsante viola `pp-btn primary`). Esempio: "vs Computer" (con Easy/Normal/Hard), "2 players", "Online". Sul telefono il CSS toglie i disegni, mette la prima scheda a tutta larghezza e le altre affiancate: deve stare in una schermata **senza scorrere** a 390×844, 360×640, 320×568 e 844×390.
4. **Pausa, fine partita, attesa:** sempre lo stesso pannello piccolo `pp-overlay > pp-panel`: icona, stato in piccolo (`pp-eyebrow`: "Paused", "Game over"…), nome del gioco (`pp-title`), una frase (`pp-text`), pulsanti impilati (`pp-actions`, uno solo viola). "Main menu" riporta alla schermata iniziale. **Mai due pulsanti con la stessa scritta** (es. due "Main menu"): se serve un solo pulsante, lascia vuoto il secondo e nascondilo.
5. **Pulsanti in alto a destra:** `pp-iconbtn` con icone SVG, in un contenitore flex, in quest'ordine e con questi id: `btn-fullscreen` (rosso), `btn-pause`, `btn-sound`. Lontani dall'angolo arrotondato del telefono: `top: calc(16px + env(safe-area-inset-top)); right: calc(24px + env(safe-area-inset-right))`. Ci pensa `ui/pewplay-punteggi.css`: fullscreen e audio restano sempre fermi nell'angolo; la pausa e ogni altro comando solo-partita (suggerimento, annulla, fine…) compaiono alla loro **sinistra**, così non spostano niente quando la partita inizia; sulla schermata iniziale (`pp-start` senza `hidden`) la pausa sparisce da sola e l'audio resta visibile. Per questo la schermata iniziale va nascosta con la classe `hidden`.
   **Tabellone:** usa `#scoreboard` con `.sb-side` / `.sb-name` / `.sb-score` e `.sb-mid` al centro, e il riquadro della modalità `#hud-mode` (`.mode-name`, `.mode-sub`): `pewplay-punteggi.css` dà a tutti gli stessi caratteri leggibili (numeri a larghezza fissa). Colori e posizioni restano del gioco.
6. **Campo di gioco:** stile semplice e pulito. Forme piene, poche linee sottili, colori del gioco ben distinti. **No**: texture rumorose, bagliori, ombre sfalsate, titoli a gradiente, font "a tema", look diversi tra menu e partita.
7. **Contrasto:** testo almeno 4.5:1. Mai testo scuro su fondo scuro, mai bianco su colori chiari (giallo, verde, arancio). Il viola dei pulsanti è `#6a4af0` con testo bianco.
8. **Online:** la schermata del multiplayer usa lo stesso pannello: `PewPlayLobby.open({ …, gameTitle: 'Nome del gioco' })`.
9. **Comandi sul telefono (obbligatori nei giochi in tempo reale).** Lo swipe da solo non basta: è impreciso e il dito copre il gioco. Se il gioco si muove con le direzioni o con dei tasti (serpente, labirinto, navicella, corsa, pezzi che cadono, picchiaduro…), su telefono e tablet mostra **comandi disegnati a schermo**:
   - una **croce direzionale** (4 frecce in un cerchio, raggio 46–76 px, si può trascinare il dito da una freccia all'altra) o una levetta, più gli eventuali pulsanti d'azione (≥ 56 px di diametro);
   - **lo spazio è riservato e usato bene**: i comandi non stanno mai sopra il campo, e il campo prende **tutto lo spazio che resta**. Non scegliere una posizione fissa: prova le disposizioni possibili e tieni quella che lascia il campo più grande (a parità, quella con i comandi più grandi). Ricalcola a ogni resize e cambio di orientamento;
   - **disposizioni da provare**: un giocatore → tutti i comandi sotto (direzioni a sinistra, azioni a destra) oppure ai lati del campo (direzioni a sinistra, azioni a destra, in basso vicino ai pollici); **due giocatori → tutti e due sotto, P1 a sinistra e P2 a destra** (azione accanto alla croce, oppure sopra se il telefono è stretto), oppure ai due lati del campo in orizzontale. **Mai** un giocatore sopra e uno sotto;
   - **in "2 players" ogni giocatore ha i suoi comandi**, riconoscibili dal colore del giocatore (etichetta P1/P2 o numero al centro della croce, testo scuro sui colori chiari). Devono funzionare **due dita insieme** (Pointer Events con `pointerId`, un dito per comando);
   - si mostrano solo con lo schermo touch (`matchMedia('(pointer: coarse)')` o al primo `pointerType === 'touch'`); con mouse e tastiera non ci sono e il campo torna grande. Swipe e tocco possono restare come alternativa sul resto dello schermo;
   - la direzione o il pulsante premuto si vede (evidenziato nel colore del giocatore); i comandi seguono il tema chiaro/scuro; con la pausa nessun pulsante resta premuto.
   Esempi (branch `preview`): [`snake`](https://github.com/pewplay/snake) (funzioni `plan`, `freeArea`, `drawPads`), [`blast-maze`](https://github.com/pewplay/blast-maze) (croce + bomba per giocatore, `layout`), [`alien-wave`](https://github.com/pewplay/alien-wave) (◀ ▶ + FIRE). I giochi a turni o col trascinamento diretto dei pezzi (carte, tavolo, puzzle) e quelli in cui si trascina direttamente il proprio pezzo (mazza dell'air hockey) non ne hanno bisogno.

10. **Margini dal bordo dello schermo.** Sul telefono niente deve toccare il bordo: gli angoli sono arrotondati, in basso c'è la barra dei gesti e il dito sul bordo scivola. Regole (in pixel CSS, come in `snake`, `blast-maze` e `alien-wave`, costanti `EDGE`, `CTRL_SIDE`, `CTRL_BOTTOM`, `GAP`):
   - **angoli arrotondati**: molti telefoni hanno angoli con raggio fino a ~55 px. Negli angoli (i primi ~55 px in orizzontale **e** in verticale) va solo lo sfondo. La **barra in alto** (punteggio, nomi, tempo a sinistra; pausa e audio a destra) sta a **24 px dai lati** e **16 px dall'alto** (costante `HEAD_X`), non a 16: altrimenti l'angolo la taglia;
   - **campo, punteggio e scritte**: almeno **16 px** dai lati e dal fondo (contando anche cornici e bordi del campo, non solo le celle); gli angoli del campo vanno arrotondati (raggio ≥ 10 px) così non entrano nella curva dello schermo;
   - **comandi a schermo**: almeno **24 px** dai lati e **26 px** dal fondo, e **14 px** di spazio tra i comandi e il campo. Messi così stanno sotto i pollici e non finiscono nella zona dei gesti;
   - **zona sicura del telefono** (notch, angoli, barra dei gesti) in più ai margini: `index.html` ha già `viewport-fit=cover`, quindi leggi `env(safe-area-inset-top|right|bottom|left)` (nel canvas con un `div` nascosto con `padding: env(safe-area-inset-*)` e `getComputedStyle`) e aggiungilo a tutti i margini;
   - i margini fanno parte del calcolo dello spazio del punto 9: prima si tolgono i margini, poi si sceglie la disposizione dei comandi che lascia il campo più grande;
   - scritte che appaiono sul campo ("Round 2", "Go!") vanno centrate **sul campo**, non sullo schermo; se la riga in alto non ci sta (per esempio col ping), accorciala invece di farla andare a capo sopra il campo.
   - **schermata iniziale**: `ui/pewplay-ui.css` ha già 18–20 px di margine sul telefono (più la zona sicura) e stringe gli spazi tra le schede sui telefoni bassi, così il menu resta in una schermata. Se il gioco aggiunge regole sue alla schermata iniziale, riprova 320×568;
   - **dentro il sito**: di solito il gioco sta sotto la barra del sito (indietro, tema, schermo intero), che sul telefono è già lontana dagli angoli. Ma **a schermo intero**, in orizzontale e aperto da solo, gli angoli del gioco sono quelli dello schermo: le regole qui sopra valgono sempre. Per vedere il gioco nella pagina del sito: `node tools/page-preview/page-preview.mjs ../<gioco> /tmp/pagina` nel repo `pewplay`;
   - **controllo**: `python3 tools/corner-check/corner-check.py screenshot.png` nel repo `pewplay` segnala ciò che finirebbe tagliato da angoli di 55 px (lo sfondo a tutto schermo può essere segnalato senza problemi: guarda l'angolo ingrandito).

11. **Accessibilità.**
   - **Due giocatori riconoscibili anche senza colori:** oltre al colore, una lettera o forma (P1/P2, cerchio/quadrato,
     bordo pieno/tratteggiato) su pezzi, punteggio e comandi a schermo. Le due tinte vanno scelte distinte anche per
     chi non distingue rosso e verde (es. blu e arancio).
   - **Meno movimento:** con `matchMedia('(prefers-reduced-motion: reduce)')` niente scosse dello schermo, lampi,
     particelle a raffica né transizioni lunghe; il gioco resta uguale.
   - **Tastiera:** tutto il menu e i pannelli si usano con Tab/Invio/Esc, con il contorno del focus visibile
     (`:focus-visible`); nei giochi che lo permettono, si gioca anche solo da tastiera.
   - Pulsanti con `aria-label`, canvas con `role="img"` e una `aria-label` breve.

Prima di pubblicare guarda davvero gli screenshot in **chiaro e scuro** a 1280×720, 390×844, 320×568 e 844×390: menu, partita, pausa, fine, e controlla che niente tocchi il bordo dello schermo.

## Giochi per due

**Giochi 1 contro 1: sempre tre modi.** Ogni gioco che si può giocare in due, uno contro l'altro (sport, giochi da tavolo, carte, duelli, a turni o in tempo reale), deve offrire **sempre**:
1. **vs Computer** (con livelli), se il gioco lo permette;
2. **2 giocatori in locale** sullo stesso dispositivo: metà schermo ciascuno o tastiere diverse nei giochi in tempo reale; a turni passando il dispositivo nei giochi a turni. Se ci sono carte o informazioni nascoste, tra un turno e l'altro mostra una schermata "Pass to Player 2" che copre il tavolo finché il giocatore non tocca "I'm ready";
3. **Online** con il modulo comune `multiplayer/`: partita con **codice** da condividere, **entra con un codice** e **partita pubblica** (Quick match). La lobby `PewPlayLobby.open` le offre già tutte e tre.

Nella schermata iniziale sono tre schede separate ("vs Computer", "2 players", "Online"). Vale anche se nel file di stato `multiplayer` è `false`. In `game.json`: `"playMode": "Both"`, tag `"multiplayer"` e una FAQ sul gioco online e una sul gioco in due sullo stesso dispositivo.

**Anche i giochi "da soli" con una sfida naturale** hanno i tre modi: tieni i modi da soli che ci sono (per esempio una scheda "Solo" con le sue opzioni) e aggiungi le schede per due. Esempi di sfida: duello sullo stesso campo (snake, conquista di territorio), campi affiancati con attacchi all'avversario (blocchi che cadono), gara 1 contro 1 (corse), stessa partita con lo stesso seme e vince chi fa più punti (quiz, calcolo, acchiappa-talpe, griglie di parole), a turni (tiri, sequenze da ripetere, impiccato, indovina il codice). I giochi davvero solitari (solitari di carte, puzzle a livelli) restano da soli.

Regole del duello: round brevi (circa 1 minuto, con un vincitore anche allo scadere del tempo), partita al meglio di qualche round, conto alla rovescia e scritta "Round N" prima di ogni round, nomi chiari nel punteggio ("You"/"CPU", "Player 1"/"Player 2", online "You"/"Rival", con "You" sempre per primo e sempre dello stesso colore). In "2 players" sul telefono ogni giocatore ha i suoi comandi a schermo, tutti e due sotto il campo (P1 a sinistra, P2 a destra) o ai lati: punto 9 di "Interfaccia e grafica".

Esempi: `air-hockey` (tempo reale: metà schermo, online con collegamento diretto), `snake` (gioco da soli con duello: scheda Solo + tre schede per due, croci direzionali separate per i due giocatori tutte e due sotto, online con host arbitro), `scopa` (a turni con carte nascoste).

## Regole per stare dentro PewPlay

**Consentito**
- Solo file statici: HTML, CSS, JS, immagini, audio, font, WebGL, WebAssembly.
- Librerie e framework vanno bene, ma **mettili nel repo** con i file già compilati: PewPlay non esegue `npm install` né build. Evita i CDN e i font esterni: se non si caricano, il gioco non parte.
- Script normali (`<script src="game.js">`) invece dei moduli ES (`type="module"`): così il gioco funziona anche aperto con doppio clic da `index.html`. Se usi moduli o TypeScript, crea un unico file con un bundler, per esempio `esbuild --bundle --format=iife`.
- **Percorsi relativi** (`src="game.js"`, non `src="/game.js"`): il gioco viene pubblicato in `/<nome-repo>/play/`.
- `localStorage` con prefisso unico (`GAME_ID + ':' + chiave`): tutti i giochi condividono il dominio.
- Metti in pausa quando la scheda non è visibile (`visibilitychange`), come nel template.
- Il gioco riempie tutta l'area disponibile a qualsiasi dimensione: desktop, tablet, telefono in verticale e in orizzontale. Deve essere giocabile col touch (Pointer Events, pulsanti di almeno 44px) e l'audio parte solo dopo un tocco o un clic.
- Niente `alert()`/`confirm()`/`prompt()`: usa schermate dentro la pagina.
- Swipe e rotella: non serve fare niente. Dentro PewPlay il sito impedisce a qualunque gioco di far scorrere la pagina (le parti scorrevoli del gioco continuano a scorrere) e mette `touch-action: none` sui `canvas`. Per scendere alle informazioni c'è la barra sotto il gioco. Aperto da solo, il gioco resta esattamente com'è nel repo.

- **Multiplayer online**: usa solo il modulo comune in `multiplayer/` (progetto Firebase `pewplay-multiplayer`, già configurato). Sono le uniche eccezioni alla regola "niente CDN": l'SDK Firebase si carica da gstatic.com solo quando il giocatore sceglie l'online, e per il collegamento diretto tra i due giocatori il browser chiede il proprio indirizzo ai server STUN pubblici e gratuiti di Google e Cloudflare (nessun dato di gioco passa da lì). Il gioco deve restare giocabile anche offline. Su `game.json` metti `"playMode": "Both"` (o `"MultiPlayer"`) e il tag `"multiplayer"`.

**Non consentito**
- Codice server (Node, PHP, Python) o database propri (per l'online c'è `multiplayer/`).
- **Chat o testo libero tra giocatori** (anche nel multiplayer).
- Sprite, suoni, musiche, font, loghi o nomi presi da giochi commerciali o da altri siti senza una licenza che lo permetta. Se usi file di terzi con licenza libera, elencali in `CREDITS.md`.
- File oltre i 25 MB (limite Cloudflare Pages).

## Provare il gioco dentro il sito, in locale

Clona `pewplay` accanto al tuo gioco:

```
cartella/
├── pewplay/
└── mio-gioco/
```
```bash
cd pewplay
npm install
npm run check -- ../mio-gioco                    # controllo veloce
npm run dev -- --games .. --only mio-gioco       # http://localhost:8080
```

## Il gioco demo

Il template contiene "dodge the blocks" con `game.json` compilato in ogni campo, copertina e screenshot: usalo come esempio: canvas nitido su schermi retina, loop con delta time, tastiera/mouse/touch, pausa automatica, record salvato. Tienilo, modificalo o cancellalo.

## Multiplayer

Vedi [`multiplayer/README.md`](multiplayer/README.md): stanza con codice, entra con codice e partita pubblica in coda, con una lobby già pronta (`PewPlayLobby.open(...)`). Nessuna chat.

## Licenza

- **Codice**: [MIT](LICENSE)
- **Immagini, suoni e testi originali**: [CC BY 4.0](LICENSE-ASSETS)
- **File di terzi**: la loro licenza, elencata in [CREDITS.md](CREDITS.md)

Chiunque può usare, modificare e ridistribuire i giochi, anche a scopo commerciale, purché **citi PewPlay** e mantenga i file di licenza. La riga da copiare è in `CREDITS.md`.

Quando crei un gioco dal template, in `CREDITS.md` sostituisci il titolo e il link con quelli del tuo gioco.
