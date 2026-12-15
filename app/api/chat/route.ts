import { leggiChat } from "@/lib/contratto";
import { rispondi } from "@/lib/risposta";

export async function GET(richiesta: Request) {
  const contattoId = new URL(richiesta.url).searchParams.get("contattoId") ?? "";
  return rispondi(await leggiChat({ contattoId }));
}
