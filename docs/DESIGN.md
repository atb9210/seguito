# Design

App di lavoro, usata spesso dal telefono: si deve capire subito chi aspetta una risposta, a che punto è e quanto vale. Solo tema chiaro.

## Colori (`app/stile.css`)

| Token | Uso |
|---|---|
| `marca` | azione principale, non letti, voce attiva. Mai decorazione |
| `marca-scura` | navigazione da 768 px |
| `marca-tenue` | riga scelta, filtro attivo, conferme |
| `inchiostro`, `tenue` | testo principale e secondario |
| `fondo`, `chat`, `linea`, `bordo` | sfondo, area messaggi, divisori, contorno dei campi |
| `pericolo`, `avviso` (+ `-tenue`) | errori ed eliminazione; finestra di 24 ore e note interne |

Le fasi hanno un colore fisso, solo in `EtichettaFase`.

## Forma

- **Caratteri:** quelli di sistema. Titolo pagina 20 px, testo 16, messaggi 15, secondario 14, etichette 12. Cifre con `tabular-nums`.
- **Spazi:** multipli di 4 px; margine di pagina 16 px, 32 da 768 px.
- **Raggi:** etichette 6, pulsanti e campi 10, pannelli 12, messaggi 16.
- **Ombre:** nessuna. Le aree si separano con una linea o con lo sfondo.
- **Icone:** solo `Icona`, a linea, spessore 1,75. Niente emoji.

## Componenti

- `campo`, `pulsante`, `pulsante-pieno` sono classi in `stile.css`. Un solo pulsante pieno per area.
- L'eliminazione sta in fondo, come testo rosso, e chiede conferma.
- Ciò che non è ancora attivo resta piccolo e grigio.
- Un valore assente non si mostra negli elenchi; nella scheda è «Non indicato».

## Struttura

- `Guscio`: navigazione a sinistra da 768 px, in basso sul telefono. Con una chat aperta sul telefono sparisce.
- Elenco 288 px da 768 px, 360 da 1024.

## Accessibilità

Contrasto AA, tocco di almeno 44 px, campi da 16 px, fuoco visibile, zone sicure di iPhone, `prefers-reduced-motion`.
