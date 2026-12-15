import { useCallback, useEffect, useRef, useState } from "react";

const OGNI = 4000;
const EVENTO = "chat:aggiorna";

/** Dopo una modifica fa rileggere subito elenco e conversazione. */
export const aggiornaTutto = () => dispatchEvent(new Event(EVENTO));

/** Legge `url` subito e poi ogni pochi secondi; le risposte superate si ignorano. */
export function useDati<T>(url: string) {
  const [dati, setDati] = useState<T>();
  const [scollegato, setScollegato] = useState(false);
  const ultima = useRef(0);

  const leggi = useCallback(async () => {
    const questa = ++ultima.current;
    const r = await fetch(url, { signal: AbortSignal.timeout(10_000) }).catch(() => null);
    if (r?.status === 401) return location.assign("/accesso");
    const corpo = r?.ok ? await r.json().catch(() => null) : null;
    if (questa !== ultima.current) return;
    setScollegato(!corpo && r?.status !== 404); // 404: cliente eliminato, lo dice la pagina
    if (corpo) setDati(corpo.dati);
  }, [url]);

  useEffect(() => {
    void leggi();
    const seVisibile = () => { if (!document.hidden) void leggi(); };
    const timer = setInterval(seVisibile, OGNI);
    addEventListener(EVENTO, leggi);
    document.addEventListener("visibilitychange", seVisibile);
    return () => {
      ultima.current++;
      clearInterval(timer);
      removeEventListener(EVENTO, leggi);
      document.removeEventListener("visibilitychange", seVisibile);
    };
  }, [leggi]);

  return { dati, scollegato };
}
