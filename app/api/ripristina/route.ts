import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { semina } from "@/lib/semina";
import { session } from "@/modules/accessi/schema";

// Ogni notte, solo nella demo: dati finti come all'inizio, sessioni (con gli IP) cancellate.
export async function GET(richiesta: Request) {
  const chiave = env.CRON_SECRET && `Bearer ${env.CRON_SECRET}`;
  if (!env.DEMO || !chiave || richiesta.headers.get("authorization") !== chiave)
    return new Response(null, { status: 404 });
  await semina();
  await db.delete(session);
  return Response.json({ ok: true });
}
