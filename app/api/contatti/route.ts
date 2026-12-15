import { elencoContatti } from "@/lib/contratto";
import { rispondi } from "@/lib/risposta";

export const GET = async () => rispondi(await elencoContatti({}));
