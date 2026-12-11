# Multiplayer online di PewPlay

Modulo comune a tutti i giochi PewPlay per giocare online, **senza chat**:

- **Play with a friend**: crei una partita e condividi un codice di 6 caratteri.
- **Join with a code**: entri nella partita di un amico.
- **Quick match**: partita pubblica, aspetti il prossimo giocatore che sceglie la stessa opzione.

Tutto passa dal progetto Firebase **`pewplay-multiplayer`** (Realtime Database in Europa, `europe-west1`), condiviso da tutti i giochi. Ogni gioco ha il suo spazio separato: `rooms/<nome-repo>/…` e `queue/<nome-repo>/…`.

## File

| File | Cosa fa |
|---|---|
| `firebase-config.js` | configurazione web del progetto (uguale per tutti i giochi) |
| `pewplay-mp.js` | il motore: stanze, coda pubblica, stato condiviso, eventi, pulizia |
| `pewplay-lobby.js` | la schermata standard con le tre scelte (facoltativa ma consigliata) |
| `database.rules.json` | le regole di sicurezza del database (già pubblicate sul progetto) |

## Usarlo in un gioco

Copia la cartella `multiplayer/` nel repo del gioco, poi in `index.html` **prima** di `game.js`:

```html
<script src="multiplayer/firebase-config.js"></script>
<script src="multiplayer/pewplay-mp.js"></script>
<script src="multiplayer/pewplay-lobby.js"></script>
<script src="game.js"></script>
```

In `game.js`:

```js
onlineButton.addEventListener('click', () => {
  PewPlayLobby.open({
    game: 'mio-gioco',          // = nome del repo, in minuscolo
    max: 2,                     // giocatori per partita (2–8)
    onReady: startOnline,       // la stanza è piena: si gioca
    onCancel: showMenu,
  });
});

function startOnline(room) {
  // room.isHost: true per chi ha creato la partita (di solito calcola la fisica)
  // room.slot: '0' per l'host, '1', '2', … per gli altri
  if (room.isHost) room.setState({ ball: { x: 0.5, y: 0.5 } });  // stato condiviso
  room.on('state', s => draw(s));                                   // arriva a tutti
  room.setMine({ paddle: 0.5 });                                    // dati solo miei
  room.on('players-data', all => { /* all[uid] = dati di ogni giocatore */ });
  room.send('goal', { by: room.slot });                             // evento una tantum
  room.on('event', e => { if (e.type === 'goal' && !e.mine) score(e.d.by); });
  room.on('player-left', () => showMessage('Your opponent left'));
  room.on('closed', () => showMenu());                              // l'host è uscito
}
// per uscire: room.leave()
```

Senza la lobby puoi chiamare direttamente `PewPlayMP.connect({ game })` e poi `createRoom({ max })`, `joinRoom(codice)` o `quickMatch({ max })`.

## Consigli

- **Un solo "arbitro"**: fai calcolare la logica (palla, punteggi, turni) all'host e agli altri solo l'input. Così due schermi non vanno mai in disaccordo.
- **Non mandare 60 aggiornamenti al secondo**: 10–20 al secondo bastano, gli altri giocatori interpolano. Risparmi banda e la quota gratuita.
- **Nessuna chat**: `send()` accetta un `type` breve e dati del gioco. Non mostrare mai testo scritto da un altro giocatore.
- Il gioco deve restare **giocabile offline** (contro il computer o in locale): l'online è un'opzione in più.

## Sicurezza

La configurazione in `firebase-config.js` **non è un segreto**: è scritta in chiaro in ogni pagina web che usa Firebase. A proteggere i dati sono:

1. **Accesso anonimo obbligatorio** (attivo nel progetto): ogni giocatore ha un id casuale, nessun dato personale.
2. **Le regole** di `database.rules.json`:
   - nessuno può elencare tutte le stanze;
   - stato, eventi e dati dei giocatori li legge e scrive solo chi è dentro la stanza;
   - i posti sono limitati a `max` e un posto preso non può essere rubato;
   - solo l'host può chiudere la stanza; ogni giocatore può liberare solo il proprio posto;
   - qualsiasi altro campo (per esempio una "chat") viene rifiutato.

Le credenziali vere (account di servizio, token di GitHub o Cloudflare) **non vanno mai** nei repo dei giochi: stanno nei *Secrets* di GitHub Actions.

### Da fare una volta nella console (consigliato)

- **App Check** con reCAPTCHA Enterprise o v3: blocca chi usa il database fuori dai tuoi siti. Console Firebase → *App Check*.
- **Limitare la chiave API** ai tuoi domini: Google Cloud Console → *API e servizi → Credenziali* → la chiave "Browser key" → *Referrer HTTP*: `https://www.pewplay.com/*`, `https://*.pewplay.pages.dev/*`, `http://localhost:*/*`.

### Limiti del piano gratuito (Spark)

Il Realtime Database gratuito permette **100 connessioni contemporanee**, 1 GB di dati e 10 GB di download al mese. Per qualche decina di partite in contemporanea basta. Se il multiplayer pubblico cresce, passa al piano Blaze (a consumo: si paga solo oltre la quota gratuita) e imposta un avviso di budget.

## Aggiornare le regole

Se modifichi `database.rules.json`, pubblicalo in Console Firebase → *Realtime Database → Regole* (incolla e *Pubblica*), oppure con la CLI:

```bash
npx firebase-tools deploy --only database --project pewplay-multiplayer
```

(con un `firebase.json` che contenga `{ "database": { "rules": "multiplayer/database.rules.json" } }`).
