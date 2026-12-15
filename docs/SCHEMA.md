# Dati e contratto

Tabelle di login, contatti, messaggi e impostazioni **già create**; `iscrizione_push` è una proposta.
Dati di esempio: [dati-finti.json](../dati-finti.json). Architettura: [ARCHITETTURA.md](ARCHITETTURA.md).

## Tabelle

Date salvate come numero (millisecondi UTC), importi in centesimi.

### `contatto`

| Campo | Tipo | Note |
|---|---|---|
| `id` | testo | chiave |
| `telefono` | testo | univoco, con prefisso |
| `nome` | testo, facoltativo | se manca si mostra il telefono |
| `fase` | testo | `nuovo`, `trattativa`, `vinto`, `perso` |
| `valore_cent` | intero, facoltativo | valore della trattativa |
| `non_letti` | intero | parte da 0 |
| `ultimo_messaggio_il` | data, facoltativa | ordina l'elenco chat |
| `ultimo_ricevuto_il` | data, facoltativa | serve per la regola delle 24 ore |
| `creato_il` | data | |

Indici: `telefono` univoco, `fase`, `ultimo_messaggio_il`.

### `messaggio`

| Campo | Tipo | Note |
|---|---|---|
| `id` | testo | chiave |
| `contatto_id` | testo | eliminato insieme al contatto |
| `whatsapp_id` | testo, facoltativo | univoco, blocca i doppioni |
| `tipo` | testo | `ricevuto`, `inviato`, `nota` |
| `testo` | testo | vuoto se c'è solo un allegato |
| `allegato` | testo, facoltativo | `foto`, `audio`, `video`, `documento` |
| `stato` | testo, facoltativo | solo per `inviato`, vedi sotto |
| `creato_il` | data | |

Indici: `whatsapp_id` univoco, `contatto_id` + `creato_il`.

Stati: `in_invio`, `inviato`, `consegnato`, `letto`, `errore`.

### `impostazione`

Una sola riga: `istruzioni_ai` (testo).

### `iscrizione_push`

`id`, `utente_id`, `endpoint` (univoco), `chiavi`, `creato_il`. Una riga per dispositivo.

### Login

`user`, `session`, `account`, `verification`, più la tabella per la 2FA: le genera Better Auth.

**Le bozze AI non hanno una tabella:** il testo proposto va nel campo di scrittura e si salva solo se una persona lo invia.

## Contratto: `lib/contratto.ts`

### Tipi

```ts
type Fase = "nuovo" | "trattativa" | "vinto" | "perso";
type Stato = "in_invio" | "inviato" | "consegnato" | "letto" | "errore";
type Allegato = "foto" | "audio" | "video" | "documento";

type Messaggio = {
  id: string;
  tipo: "ricevuto" | "inviato" | "nota";
  testo: string;
  allegato: Allegato | null;
  stato: Stato | null;
  data: string;                  // ISO, UTC
};

type Contatto = {
  id: string;
  nome: string | null;
  telefono: string;
  fase: Fase;
  valoreCent: number | null;     // 44900 = 449,00 €
  nonLetti: number;
  ultimoMessaggio: Messaggio | null;  // note escluse
  rispostaEntro: string | null;  // oltre questa data non si può scrivere liberamente
};

type Errore = "non_autorizzato" | "dati_non_validi" | "non_trovato"
  | "finestra_chiusa" | "troppe_richieste" | "servizio_non_disponibile";

type Risultato<T> = { ok: true; dati: T } | { ok: false; errore: Errore };
```

### Funzioni

Tutte restituiscono `Promise<Risultato<…>>`.

| Schermata | Funzione | Input | Restituisce |
|---|---|---|---|
| Chat, Clienti | `elencoContatti` | `{ fase?, cerca? }` | `Contatto[]`, dal più recente |
| Chat | `leggiChat` | `{ contattoId, primaDi? }` | `{ contatto, messaggi, altri }` |
| Chat | `segnaLetta` | `{ contattoId }` | `null` |
| Chat | `inviaMessaggio` | `{ contattoId, testo }` | `Messaggio` |
| Chat | `aggiungiNota` | `{ contattoId, testo }` | `Messaggio` |
| Chat | `suggerisciRisposta` | `{ contattoId }` | `{ testo }`, non invia |
| Clienti | `cambiaFase` | `{ contattoId, fase }` | `Contatto` |
| Clienti | `aggiornaContatto` | `{ contattoId, nome, valoreCent }` | `Contatto` |
| Clienti | `eliminaContatto` | `{ contattoId }` | `null`, elimina anche i messaggi |
| Impostazioni | `leggiImpostazioni` | nessuno | `{ istruzioniAi, notificheAttive }` |
| Impostazioni | `salvaImpostazioni` | `{ istruzioniAi }` | `null` |
| Impostazioni | `attivaNotifiche` | iscrizione del browser | `null` |
| Impostazioni | `disattivaNotifiche` | `{ endpoint }` | `null` |

- `leggiChat`: messaggi dal più vecchio al più nuovo, 50 per volta. Se `altri` è `true`, si caricano i precedenti con `primaDi`, cioè l'`id` del messaggio più vecchio già visibile.
- **Già pronte:** `elencoContatti`, `leggiChat`, `segnaLetta`, `inviaMessaggio` (simulato), `aggiungiNota`, `cambiaFase`, `aggiornaContatto`, `eliminaContatto`, `leggiImpostazioni`, `salvaImpostazioni`.
- **Da fare:** `suggerisciRisposta`, `attivaNotifiche`, `disattivaNotifiche`. Fino ad allora `notificheAttive` è sempre `false`.
- `notificheAttive` indica se l'utente ha almeno un dispositivo iscritto.
- **Aggiornamento della chat:** `GET /api/chat?contattoId=…`, ogni pochi secondi, stessa risposta di `leggiChat`.
- **Accesso, 2FA e uscita:** client di Better Auth, fuori dal contratto. Pagine `/accesso` e `/attiva-2fa`.
- **Indirizzi:** `/chat?id=…` e `/clienti?id=…` aprono un cliente.
- `aggiornaContatto` è pronta, ma nessuna schermata la usa: nome e valore sono in sola lettura.
