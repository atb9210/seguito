// Tutte le icone dell'app: a linea, 24x24, stesso spessore. Decorative: il testo lo dà chi le usa.
const DISEGNI = {
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  clienti: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8",
  impostazioni: "M4 7h9M19 7h1M4 17h1M11 17h9M16 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  persona: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0",
  cerca: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.5 4.5",
  indietro: "M19 12H5M11 6l-6 6 6 6",
  chiudi: "M6 6l12 12M18 6L6 18",
  invia: "M4 12l16-8-6 16-3-7zM11 13l9-9",
  nota: "M5 4h14v10l-5 6H5zM14 20v-6h5",
  suggerisci: "M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM19 16v5M16.5 18.5h5",
  orologio: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2",
  spunta: "M5 12.5l4.5 4.5L19 7",
  doppia: "M2 12.5L6.5 17 15 8M11 16l1 1 9.5-9.5",
  attenzione: "M12 4l9 16H3zM12 10v4M12 17v.1",
  foto: "M3 7h4l2-3h6l2 3h4v12H3zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  audio: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM5.5 12a6.5 6.5 0 0 0 13 0M12 18.5V21",
  video: "M3 6h12v12H3zM15 11l6-4v10l-6-4z",
  documento: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
} as const;

export type NomeIcona = keyof typeof DISEGNI;

export const Icona = ({ nome, className = "size-5" }: { nome: NomeIcona; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round"
    strokeLinejoin="round" aria-hidden className={`shrink-0 ${className}`}>
    <path d={DISEGNI[nome]} />
  </svg>
);
