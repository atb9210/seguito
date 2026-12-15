import { redirect } from "next/navigation";
import Attiva2FA from "@/frontend/components/accesso/Attiva2FA";
import { Pannello } from "@/frontend/components/accesso/Pannello";
import { env } from "@/lib/env";
import { sessione } from "@/lib/sessione";

export default async function PaginaAttiva2FA() {
  const s = await sessione();
  if (!s) redirect("/accesso");
  if (env.DEMO || s.user.twoFactorEnabled) redirect("/chat");
  return (
    <Pannello titolo="Attiva il codice 2FA" testo="Serve un'app dei codici sul telefono, per proteggere i tuoi clienti.">
      <Attiva2FA />
    </Pannello>
  );
}
