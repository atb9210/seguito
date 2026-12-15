import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
import { env } from "@/lib/env";

const rotte = toNextJsHandler(auth);

// Nella demo l'accesso è di tutti: niente cambio password, 2FA o sessioni degli altri.
const inDemo = ["/api/auth/sign-in/email", "/api/auth/sign-out", "/api/auth/get-session"];

const filtra = (rotta: (r: Request) => Promise<Response>) => async (richiesta: Request) =>
  env.DEMO && !inDemo.includes(new URL(richiesta.url).pathname)
    ? new Response(null, { status: 404 })
    : rotta(richiesta);

export const GET = filtra(rotte.GET);
export const POST = filtra(rotte.POST);
