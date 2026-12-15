![Seguito: i tuoi clienti in chat, in ordine](docs/immagini/copertina.png)

# Seguito

**Un CRM per i piccoli negozi che vendono in chat.** Mostra subito chi aspetta una risposta, a che punto è la trattativa e quanto vale.

## Prova la demo

**[seguito-crm.vercel.app](https://seguito-crm.vercel.app)**

| Email | Password |
|---|---|
| `demo@example.com` | `seguito-demo-2026` |

L'accesso è condiviso: **non inserire dati veri**, li vedono tutti. I dati finti tornano come all'inizio ogni notte. Nella demo si entra senza codice 2FA.

| | |
|---|---|
| **Problema** | Le trattative si perdono tra i messaggi di tutti i giorni |
| **Soluzione** | Tre schermate: chat, clienti, impostazioni. Prima il telefono, poi il computer |
| **Stato** | Prototipo funzionante con dati finti. Il collegamento a WhatsApp non c'è ancora |
| **Tecnologie** | Next.js 16, TypeScript, SQLite, Drizzle, Better Auth, Tailwind 4 |

![Elenco chat, conversazione, clienti e scheda sul telefono](docs/immagini/telefono.png)

## Cosa fa

- **Chat:** non letti, ricerca, note interne, bozze conservate, avviso quando si chiude la finestra di 24 ore di WhatsApp.
- **Clienti:** fase e valore di ogni trattativa; la fase si cambia con un tocco.
- **Accesso:** registrazione chiusa, codice 2FA obbligatorio (tranne nella demo), limite ai tentativi.

**Da fare:** bozza di risposta con l'AI, invio reale con l'API ufficiale di WhatsApp, notifiche.

## Com'è fatto

```mermaid
flowchart LR
  P[Pagine] --> C[Contratto] --> A[Controller<br>sessione, input, decisioni] --> Q[Query] --> D[(SQLite)]
```

Ogni funzione è un modulo con la sua cartella. Il frontend conosce solo `lib/contratto.ts`.

| Scelta | Perché |
|---|---|
| L'AI proporrà, una persona invierà | Nessuna risposta automatica a nome del negozio |
| SQLite, un solo processo | Un file da salvare, nessun servizio da gestire |
| Massimo 80 righe per file | Lo controlla un test: ogni file si legge in 30 secondi |
| Sessione e input controllati in un punto solo | Una nuova funzione nasce già protetta |

## Provalo

Serve Node.js 24.

```bash
npm ci
npm run prepara   # crea .env, database e dati finti
npm run utente    # crea il tuo accesso
npm run dev       # http://localhost:3100
```

Al primo accesso si attiva il codice 2FA con un'app dei codici. Controlli: `npm test` e `npm run tipi`.

## Approfondire

- [Scheda in PDF](docs/Seguito-scheda.pdf): il progetto in una pagina
- [Prodotto](docs/PRODOTTO.md): idea, mercato, cosa resta da dimostrare
- [Architettura](docs/ARCHITETTURA.md) e [dati](docs/SCHEMA.md)
- [Design](docs/DESIGN.md) e [marchio](docs/MARCHIO.md)

---

Progetto indipendente, non affiliato a WhatsApp o Meta. Clienti e messaggi nelle immagini sono inventati.
