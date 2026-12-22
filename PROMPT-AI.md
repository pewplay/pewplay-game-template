# Prompt per creare un gioco PewPlay con un'AI

> **Come si usa**
> 1. Apri una chat nuova con un'AI che può **eseguire codice e creare file** (serve per provare il gioco e preparare lo zip).
> 2. Allega lo zip di questo template, `pewplay-game-template`.
> 3. Incolla tutto il testo da "Sei uno sviluppatore…" in giù e compila la riga **GIOCO DA FARE**.
>
> Questo file non viene pubblicato sul sito: i file `.md` sono esclusi automaticamente.

---

**GIOCO DA FARE:** <descrivi il genere o l'idea del gioco; facoltativi: titolo e slug che vuoi tu>

---

Sei uno sviluppatore di giochi HTML5. Devi creare **da zero** un gioco completo per **PewPlay** (https://www.pewplay.com), un sito di giochi gratuiti per browser. Lavora in autonomia senza fare domande e consegna **uno zip pronto da pubblicare**.

In allegato c'è `pewplay-game-template`, il template ufficiale. Leggi prima il suo `README.md`: spiega come funziona PewPlay e cosa contiene ogni campo di `game.json`. Usa il template come base:
- tieni la struttura dei file e `.github/workflows/pewplay.yml` **identico**;
- prendi dal gioco demo le buone pratiche (canvas nitido, delta time, pausa automatica, `localStorage` con prefisso);
- sostituisci il gioco demo con il tuo.

Se il template non è allegato, scaricalo:
```
git clone --depth 1 https://github.com/pewplay/pewplay-game-template.git
```

## 1. Come funziona PewPlay

- Ogni gioco è un repo GitHub dell'organizzazione `pewplay` fatto di soli file statici, e viene pubblicato in `/<slug>/play/`.
- Il sito mostra il gioco in un iframe che occupa **tutto lo spazio disponibile**: desktop, tablet, telefono in verticale e in orizzontale, schermo intero.
- Il sito è **solo in inglese**: tutti i testi del gioco e di `game.json` vanno in inglese naturale.
- Il sito blocca già lo scroll della pagina causato dai gesti dentro l'iframe. Il gioco non deve occuparsene, ma non deve nemmeno creare scroll suo.

## 2. Nome e originalità

- Se il nome non ti è stato indicato, scegli un **titolo** in inglese (1–4 parole) e uno **slug** in minuscolo con trattini. Lo slug è il nome del repo e l'indirizzo `pewplay.com/<slug>/`.
- Lo slug deve essere **nuovo**:
  - controlla `https://www.pewplay.com/sitemap.xml`, se riesci a leggerlo;
  - prova `git ls-remote https://github.com/pewplay/<slug>.git`: se risponde, il nome è già usato;
  - se non riesci a fare nessuno dei due controlli, scegli un nome poco comune e segnalalo nel riepilogo.
- Ispirarsi a un **genere** va bene, copiare no. Non usare nomi, loghi, personaggi, grafica, suoni o testi di giochi o marchi commerciali, e non citarli mai: né nel gioco, né in `game.json`, né nei commenti. Vale anche per i nomi di giochi famosi usati come nome del genere.
- Disegna tutta la grafica da codice (canvas, SVG, CSS o WebGL) e sintetizza i suoni con Web Audio. Niente immagini o suoni presi dal web, niente CDN, niente font esterni.

## 3. Qualità richiesta

Il gioco deve essere completo e rifinito come i migliori giochi casual per browser, non un prototipo:
- menu iniziale, partita, fine partita con punteggio e pulsante "Play again";
- **interfaccia PewPlay obbligatoria**: segui la sezione "Interfaccia e grafica" del `README.md` del template (cartella `ui/`: schermata iniziale a schede `pp-start`, pannello unico `pp-panel` per pausa e fine, tema chiaro/scuro che segue il sito con `pewplay-theme.js`, contrasto almeno 4.5:1). Grafica del campo semplice e pulita: forme piene, poche linee, niente bagliori, texture o titoli a gradiente. Esempio: il repo `pewplay/air-hockey` (branch `preview`);
- animazioni, particelle e feedback ricchi;
- record salvato.

**Responsive**
- Riempie l'intera finestra a qualsiasi dimensione e rapporto. Provalo almeno a 1280×720, 1920×1080, 390×844 (telefono verticale), 844×390 (telefono orizzontale) e 768×1024 (tablet).
- Un'area di gioco a rapporto fisso va scalata e centrata, con uno sfondo coerente intorno (mai bande bianche). Se il gioco può adattarsi davvero alla forma dello schermo, ancora meglio.
- I canvas devono tenere conto di `devicePixelRatio` per restare nitidi.
- Ricalcola tutto su resize e cambio di orientamento.
- `html, body { margin:0; height:100%; overflow:hidden }`, con `100dvh`. Niente scroll o overflow di nessun tipo.
- `touch-action: none` sull'area di gioco, niente selezione di testo e niente menu contestuale.
- Pulsanti e testi leggibili anche a 390px di larghezza: bersagli touch di almeno 44px.
- Le coordinate di tocco e mouse devono essere corrette anche dopo lo scaling.

**Giochi per due**

**Giochi 1 contro 1: sempre tre modi.** Ogni gioco che si può giocare in due, uno contro l'altro (sport, giochi da tavolo, carte, duelli, a turni o in tempo reale), deve offrire **sempre**:
1. **vs Computer** (con livelli), se il gioco lo permette;
2. **2 giocatori in locale** sullo stesso dispositivo: metà schermo ciascuno o tastiere diverse nei giochi in tempo reale; a turni passando il dispositivo nei giochi a turni. Se ci sono carte o informazioni nascoste, tra un turno e l'altro mostra una schermata "Pass to Player 2" che copre il tavolo finché il giocatore non tocca "I'm ready";
3. **Online** con il modulo comune `multiplayer/`: partita con **codice** da condividere, **entra con un codice** e **partita pubblica** (Quick match). La lobby `PewPlayLobby.open` le offre già tutte e tre.

Nella schermata iniziale sono tre schede separate ("vs Computer", "2 players", "Online"). In `game.json`: `"playMode": "Both"`, tag `"multiplayer"` e una FAQ sul gioco online e una sul gioco in due sullo stesso dispositivo.

**Anche un gioco da soli con una sfida naturale** (duello sullo stesso campo, gara 1 contro 1, stessa partita e vince chi fa più punti, a turni) ha i tre modi per due, oltre ai suoi modi da soli (per esempio una scheda "Solo"). Segui le regole del duello nella sezione "Giochi per due" del `README.md` del template. Esempio: il repo `pewplay/snake` (branch `preview`).

**Mobile e touch**
- Deve essere giocabile davvero col dito, usando i Pointer Events. Mouse e tastiera devono funzionare comunque.
- **Giochi in tempo reale (direzioni, salti, spari, rotazioni): comandi disegnati a schermo**, non solo swipe. Croce direzionale o levetta (raggio 46–76 px) più pulsanti d'azione (≥ 56 px), mostrati solo con lo schermo touch. I comandi non coprono mai il campo e il campo prende **tutto lo spazio che resta**: prova le disposizioni possibili (comandi sotto il campo, oppure ai lati) e scegli quella che lascia il campo più grande, ricalcolando a ogni resize.
- **In "2 players" ogni giocatore ha i suoi comandi, tutti e due sotto: P1 a sinistra e P2 a destra** (in orizzontale anche ai due lati del campo), mai uno sopra e uno sotto. Colore del giocatore ben visibile, due dita insieme (un `pointerId` per comando). Dettagli al punto 9 di "Interfaccia e grafica" del `README.md`; esempi `pewplay/snake`, `pewplay/blast-maze`, `pewplay/alien-wave`.
- **Margini dal bordo dello schermo**: niente tocca il bordo. Campo, punteggio e scritte ad almeno 16 px dai lati e dal fondo; comandi a schermo ad almeno 24 px dai lati e 26 px dal fondo (lontani da angoli arrotondati e barra dei gesti), con 14 px tra comandi e campo; **angoli arrotondati** (fino a ~55 px): negli angoli solo sfondo, la barra in alto (punteggio a sinistra, pausa/audio a destra) a 24 px dai lati e 16 px dall'alto. Valgono anche quando il gioco è dentro il sito: a schermo intero e in orizzontale i suoi angoli sono quelli dello schermo. Aggiungi sempre la zona sicura `env(safe-area-inset-*)`. Dettagli al punto 10 di "Interfaccia e grafica" del `README.md`.
- L'audio parte solo dopo un gesto dell'utente. Aggiungi un pulsante mute.
- Il gioco va in pausa quando la pagina è nascosta (`visibilitychange`).
- Niente `alert()`, `confirm()` o `prompt()`: usa schermate dentro la pagina.

**Tecnica**
- Usa `index.html`, `style.css` e `game.js` (o pochi file JS), con codice leggibile e non minificato.
- **Niente moduli ES** (`<script type="module">`): il gioco deve funzionare anche aperto con doppio clic dal disco (`file://`).
- Nessuna richiesta di rete esterna e zero errori in console. Uniche eccezioni: il multiplayer online con la cartella `multiplayer/` del template (SDK Firebase da gstatic.com e server STUN pubblici per il collegamento diretto, vedi `multiplayer/README.md`), mai con server o database propri.
- **Niente chat** né testo libero tra giocatori.
- **Solo grafica, suoni e font originali** (disegnati in codice o creati per il gioco) o con licenza libera elencata in `CREDITS.md`. Mai sprite, suoni, loghi o nomi di giochi commerciali.
- In `index.html` metti `<html lang="en">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` e `<title>` uguale al titolo del gioco. Usa solo percorsi relativi.
- **localStorage**: tutte le chiavi hanno il prefisso `<slug>:` (nel template, `GAME_ID` = slug), perché tutti i giochi condividono lo stesso dominio.

## 4. File da consegnare (cartella `<slug>/`)

```
<slug>/
  index.html
  style.css
  game.js
  ui/pewplay-ui.css              ← copiato dal template
  ui/pewplay-theme.js            ← copiato dal template
  ui/pewplay-punteggi.css        ← copiato dal template, caricato DOPO style.css
  LICENSE                        ← copiato dal template (MIT per il codice)
  LICENSE-ASSETS                 ← copiato dal template (CC BY 4.0 per immagini, suoni e testi)
  CREDITS.md                     ← dal template, con titolo e link https://www.pewplay.com/<slug>/
  README.md                      ← titolo + link "Play on PewPlay" a https://www.pewplay.com/<slug>/
  game.json                      ← vedi sotto
  preview.png                    ← icona 512×512
  cover.png                      ← 1280×1280 quadrata (preview.png: stessa artwork, 512×512)
  screenshots/1.png 2.png 3.png  ← 1280×720
  .github/workflows/pewplay.yml  ← copiato identico dal template
```

Non mettere nella cartella file di lavoro o note. Unica eccezione: se il gioco è multiplayer, `tests/multiplayer.test.cjs` + `tests/fake-firebase.js` + `tests/README.md` (vedi template) sono obbligatori: il test deve giocare una partita online completa tra due pagine simulate, rivincita inclusa, e passare prima della consegna.

### game.json

Parti dal `game.json` del template: stessi campi e stesso ordine, in inglese, JSON valido indentato con 2 spazi. Regole per ogni campo:
- `title`: il titolo del gioco.
- `seoTitle`: titolo per Google, 30–50 caratteri, che inizia con il titolo del gioco e aggiunge le parole che la gente cerca (genere, nome comune del gioco, "2 Player" solo se è vero). Non scrivere "PewPlay": lo aggiunge il sito.
- `description`: UNA frase di 120–155 caratteri, specifica di questo gioco, con il titolo del gioco nei primi 40 caratteri, "free" e "online" o "browser".
- `about`: 2–3 paragrafi separati da `\n\n`, 90–180 parole in tutto: cosa si fa, cosa lo rende divertente, le meccaniche vere. Non parlare di pulsante fullscreen, ping o tema chiaro/scuro: vanno in `controls`, `tips` o `faq`.
- `howToPlay`: 80–150 parole in 2 paragrafi separati da `\n\n`. La prima frase contiene il titolo e dice l'obiettivo. Primo paragrafo: mosse e regole reali. Secondo: come si vince o si perde, punteggio, modalità.
- `controls`: da 2 a 5 voci `{ "input", "action" }`, solo comandi che esistono davvero, compresi quelli touch.
- `tips`: 3–4 consigli specifici, una frase ciascuno.
- `faq`: 5–7 voci, scritte come la gente cerca su Google, con risposte complete di 20–55 parole (nei giochi per due aggiungi una sul gioco online e una sul gioco in due sullo stesso dispositivo, che dica dei comandi separati sul telefono):
  - "How do you play <Title>?" oppure "How do you win at <Title>?", per prima;
  - "Is <Title> free to play?";
  - una su telefono/tablet, con risposta onesta;
  - almeno due specifiche del gioco (regole, modalità, livelli, punteggio).
- `category`: una tra Action, Arcade, Board, Card, Casual, Educational, Puzzle, Racing, Sports, Strategy.
- `tags`: 4–6 parole minuscole.
- `author`: "PewPlay", salvo diversa indicazione.
- `playMode`: SinglePlayer, MultiPlayer o Both.
- `orientation`: any, landscape o portrait.
- `cover`: "cover.png".
- `screenshots`: ["screenshots/1.png", "screenshots/2.png", "screenshots/3.png"].
- `added`: la data di oggi (AAAA-MM-GG).
- `draft`: **false**. Il gioco viene pubblicato prima sul sito di anteprima e solo dopo, a mano, su quello pubblico.

### Immagini (sono la vetrina del gioco: falle belle)

- **screenshots 1–3** (1280×720): tre momenti diversi di partita vera e attraente. Niente schermate vuote, di caricamento o solo testo. Catturali con Playwright (o un browser headless) giocando davvero, oppure portando il gioco con uno script a uno stato reale interessante.
- **cover.png** (1280×1280, quadrata): artwork disegnata con soggetto intero centrato, niente testo/HUD; **preview.png** è la stessa artwork a 512×512, non tagliata.
- **preview.png** (512×512): un'**icona**, non uno screenshot rimpicciolito. Sfondo pieno su tutta l'immagine, senza bordi né trasparenza, e un soggetto riconoscibile nello stile del gioco. Tutto ciò che conta va nel **60% centrale**, perché il sito arrotonda molto gli angoli. Al massimo una parola corta, meglio nessuna. Deve restare leggibile anche ridotta a 96×96.

## 5. Verifica prima di consegnare (obbligatoria)

1. **Validatore ufficiale del sito:**
   ```
   git clone --depth 1 https://github.com/pewplay/pewplay.git
   node pewplay/src/check-game.js ./<slug>
   ```
   Deve dare **zero ERRORI e zero AVVISI** (l'ultima riga deve essere "Risultato: pronto per PewPlay."). Se non riesci a scaricarlo, controlla a mano tutti i punti di questo documento.
2. **Prova alle 5 dimensioni, in tema chiaro e scuro** (`colorScheme` di Playwright): servi il gioco con un piccolo server statico e aprilo alle 5 dimensioni elencate sopra, con touch attivo per telefono e tablet. La schermata iniziale deve stare tutta nello schermo senza scorrere. Niente errori in console, niente overflow, gioco che riempie lo schermo e comandi visibili. Guarda davvero gli screenshot.
3. **Prova da disco:** aprilo anche da `file://.../<slug>/index.html`, senza errori.
4. **Partite complete:** giocane una da desktop e una col touch: menu, partita, fine partita, Play again.
5. **Comandi touch:** a 390×844, 320×568, 844×390 e 768×1024 con touch attivo, i comandi a schermo si vedono, non coprono il campo, non lasciano spazio sprecato (il campo è il più grande possibile), rispettano i margini dal bordo e rispondono. In "2 players" prova due tocchi insieme (CDP `Input.dispatchTouchEvent` con due punti): ognuno deve muovere il suo giocatore.

## 6. Consegna

- Crea uno zip chiamato **`pewplay-<slug>.zip`** con questa struttura esatta, che è quella usata dagli script di pubblicazione:
  ```
  pewplay-adapted-games/
    <slug>/
      index.html
      ...
  ```
- Dammi lo zip come file scaricabile.
- Poi scrivimi un breve riepilogo **in italiano**:
  - titolo e slug scelti;
  - cosa fa il gioco;
  - come si comporta su desktop, telefono verticale, telefono orizzontale e tablet;
  - eventuali problemi rimasti.
- Se ti chiedo una correzione, rimandami lo zip completo aggiornato con lo stesso nome.
