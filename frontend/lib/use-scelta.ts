import { useSearchParams } from "next/navigation";

/** Cliente aperto, scritto nell'indirizzo (?id=): funzionano «Indietro», ricarica e link diretti. */
export function useScelta() {
  const id = useSearchParams().get("id");
  const scegli = (nuovo: string | null) =>
    history.pushState(null, "", nuovo ? `?id=${encodeURIComponent(nuovo)}` : location.pathname);
  return [id, scegli] as const;
}
