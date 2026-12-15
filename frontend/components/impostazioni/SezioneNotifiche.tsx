// Notifiche: spente finché non c'è il modulo notifiche.
export default function SezioneNotifiche() {
  return (
    <section className="flex items-start justify-between gap-4 p-4 md:p-6">
      <div>
        <h2 className="font-semibold">Notifiche</h2>
        <p className="mt-1 text-sm text-tenue">Avviso quando arriva un nuovo messaggio WhatsApp.</p>
      </div>
      <span className="shrink-0 rounded-md bg-fondo px-2 py-1 text-xs font-medium text-tenue">In arrivo</span>
    </section>
  );
}
