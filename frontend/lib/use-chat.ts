import { useEffect, useState } from "react";
import { leggiChat, segnaLetta, type Contatto, type Messaggio } from "@/lib/contratto";
import { unisci } from "./unisci";
import { aggiornaTutto, useDati } from "./use-dati";

type Chat = { contatto: Contatto; messaggi: Messaggio[]; altri: boolean };

export function useChat(contattoId: string) {
  const { dati, scollegato } = useDati<Chat>(`/api/chat?contattoId=${encodeURIComponent(contattoId)}`);
  const [messaggi, setMessaggi] = useState<Messaggio[]>([]);
  const [altri, setAltri] = useState<boolean>(); // noto solo dopo aver caricato i precedenti

  useEffect(() => { if (dati) setMessaggi((v) => unisci(v, dati.messaggi)); }, [dati]);

  const nonLetti = dati?.contatto.nonLetti;
  useEffect(() => {
    if (nonLetti) segnaLetta({ contattoId }).then((r) => r.ok && aggiornaTutto()).catch(() => {});
  }, [nonLetti, contattoId]);

  const caricaPrecedenti = async () => {
    const r = await leggiChat({ contattoId, primaDi: messaggi[0]?.id }).catch(() => null);
    if (!r?.ok) return false;
    setMessaggi((v) => unisci(r.dati.messaggi, v));
    setAltri(r.dati.altri);
    return true;
  };

  return { caricata: Boolean(dati), messaggi, altri: altri ?? dati?.altri ?? false, scollegato, caricaPrecedenti };
}
