# Architettura

I moduli `bozze`, `webhook` e `notifiche` sono progettati qui ma **non ancora scritti**.
Idea e mercato: [PRODOTTO.md](PRODOTTO.md). Comandi: [README](../README.md).

## In 30 secondi

- Ogni funzione dell'app è un **modulo**: una cartella con tutto il suo dentro.
- Nel modulo, **controller** e **query** stanno in file separati.
- File corti: circa 50 righe, massimo 80.
- Il frontend usa solo `lib/contratto.ts`.

```
Pagina → contratto → controller → query → SQLite
```

## Stack

Next.js 16, TypeScript, SQLite, Drizzle, Better Auth, Zod, AI SDK, Web Push. Un solo processo, niente Redis né code.

| Pezzo | Scelta e perché | Si guadagna | Si perde |
|---|---|---|---|
| Database | SQLite con `@libsql/client`, senza servizi da gestire | Un file, backup semplice | Una scrittura alla volta, un solo server |
| Auth | Better Auth: utenti e sessioni restano da noi | 2FA inclusa, nessun servizio esterno | Aggiornamenti e recupero accessi a carico nostro |
| API | Server Actions, più un GET per aggiornare la chat | Tipi condivisi, poco codice | Non adatta ad app esterne |
| Webhook | API ufficiale Meta, un solo endpoint | Firma verificabile, sessione ufficiale | Configurazione Meta, modelli oltre le 24 ore |
| AI | AI SDK, un modello piccolo come Claude Haiku 5.5 | Una chiamata, fornitore sostituibile | Costo a consumo, dati inviati al fornitore |
| Notifiche | Web Push standard | Nessun abbonamento | Su iPhone serve l'app nella schermata Home |
| Hosting | Un server proprio, dietro una rete privata | Non esposto su internet | Server da mantenere; per i webhook serve un indirizzo pubblico |
| Demo online | Vercel e Turso (SQLite remoto), solo dati finti | Nessun server da gestire | Dati presso un fornitore esterno |

## Struttura

```
app/                 pagine e rotte; (protette) richiede accesso e 2FA
frontend/
  components/        chat, clienti, impostazioni, accesso, comuni
  lib/               tempo.ts, filtra.ts, bozza.ts e gli hook use-*.ts
modules/
  contatti/
    schema.ts        tabella e indici
    validazione.ts   input ammessi (Zod)
    query.ts         legge e scrive nel database
    controller.ts    controlla e decide
    tipi.ts          dati che vede il frontend
    test.ts
  messaggi/
  bozze/             proposte dell'AI
  webhook/           messaggi in arrivo da Meta
  notifiche/
lib/
  db.ts              connessione al database
  auth.ts            configurazione Better Auth
  sessione.ts        chi è l'utente
  azione.ts          sessione + validazione + errori
  contratto.ts       indice delle funzioni per il frontend
```

I nomi dei file sono uguali in tutti i moduli. Un modulo crea solo i file che gli servono.

## Chi fa cosa

| File | Fa | Non fa |
|---|---|---|
| `controller.ts` | Controlla sessione e input, chiama le query, restituisce il risultato | SQL |
| `query.ts` | Legge e scrive nel database | Controlli di accesso, decisioni |
| `validazione.ts` | Descrive l'input ammesso | Altro |
| `lib/azione.ts` | Applica sessione, validazione ed errori in un punto solo | Logica di un modulo |

Esempio indicativo:

```ts
// modules/contatti/query.ts
export const aggiornaFase = (id: string, fase: Fase) =>
  db.update(contatto).set({ fase }).where(eq(contatto.id, id));

// modules/contatti/controller.ts
export const cambiaFase = azione(schemaCambiaFase, ({ id, fase }) =>
  aggiornaFase(id, fase));
```

## Regole per i file

1. **Circa 50 righe, massimo 80**, con controllo automatico. File generati esclusi.
2. **Un file, una responsabilità.** Una funzione fa una cosa, di solito in meno di 15 righe.
3. **Se un file cresce, si divide per azione:** `query.ts` diventa `query/elenco.ts` e `query/aggiorna.ts`. Non prima che serva.
4. **JavaScript moderno (ES6+):** moduli `import`/`export`, `const`, arrow function, destructuring, `async`/`await`.
5. **Librerie solo se tolgono codice vero.** Prima si usa ciò che offrono già la piattaforma e lo stack.

## Indici

- **Per chi legge:** `contratto.ts` elenca le funzioni disponibili; il README ha una riga per modulo.
- **Per il database:** messaggi per contatto e data, contatti per fase, ID WhatsApp univoco. Altri solo per ricerche reali.

## Come si aggiunge una funzione

1. Nuova cartella in `modules/`.
2. Una riga in `contratto.ts`.
3. Se ha una tabella: una riga nell'indice delle tabelle e una migrazione.

Gli altri moduli non si riscrivono.

- **Moduli indipendenti:** un modulo non usa mai le query di un altro.
- **Uso interno:** se serve a un altro modulo, espone una funzione in `interno.ts`. Esempio: il webhook, che non ha un utente collegato, salva i messaggi così. Le funzioni interne non entrano nel contratto.
- **Frontend stabile:** usa solo il contratto, quindi l'interno può cambiare senza toccare le pagine.

## Quando passare a Postgres

Con più server, più aziende o molte scritture insieme. Cambiano soprattutto `db.ts`, schemi e migrazioni, più qualche query. Pagine e contratto restano uguali.

## Sicurezza

- **Database:** file leggibile solo dall'utente del server. Query parametrizzate, backup cifrati, cancellazione completa di un cliente.
- **Auth:** registrazione chiusa, 2FA obbligatoria (tranne con `DEMO=1`), cookie `HttpOnly` e `Secure`, limite ai tentativi, sessioni revocabili. Primo utente creato da terminale, senza password nel codice.
- **API:** ogni azione controlla prima la sessione, poi l'input. Restituisce solo i campi necessari, senza errori interni. `query.ts` e `interno.ts` non sono raggiungibili dal browser.
- **Webhook:** firma `X-Hub-Signature-256` verificata sul corpo originale, numero destinatario controllato, dimensione limitata. L'ID univoco blocca doppioni e ripetizioni. Senza secret l'app non parte.
- **AI:** nessuno strumento e nessun invio: propone una bozza e una persona decide. Riceve solo gli ultimi messaggi, senza numero di telefono. Limite di richieste.
- **Notifiche:** solo «Nuovo messaggio», senza testo del cliente. Iscrizioni legate all'utente, indirizzi push limitati ai servizi noti.
- **Hosting:** app in ascolto solo su `localhost`, HTTPS tramite un proxy, chiavi in un file `.env` mai salvato nella repository.

### Demo pubblica

Con `DEMO=1` si entra senza 2FA. In `/api/auth` restano solo entrata, uscita e lettura della sessione, così nessuno cambia la password agli altri. Ogni notte `/api/ripristina`, protetta da `CRON_SECRET`, rimette i dati finti e cancella le sessioni. Da non usare con dati veri.

### Limiti aperti

1. Meta richiede un indirizzo pubblico HTTPS: si inizia con webhook firmati simulati, poi si espone solo `/api/webhook`.
2. Prima dei dati veri servono un utente di sistema separato e backup cifrati.
