// Caricamento di un elenco: righe vuote con la forma di quelle vere.
export const Attesa = ({ testo }: { testo: string }) => (
  <div className="w-full flex-1 overflow-hidden bg-white md:w-72 lg:w-90 md:border-r">
    <p role="status" className="px-4 pt-5 pb-3 text-sm text-tenue">{testo}</p>
    {[..."123456"].map((n) => (
      <div key={n} aria-hidden className="flex animate-pulse gap-3 px-4 py-3">
        <span className="size-11 rounded-full bg-fondo" />
        <span className="flex-1 space-y-2 pt-1">
          <span className="block h-3.5 w-2/5 rounded bg-fondo" />
          <span className="block h-3.5 w-4/5 rounded bg-fondo" />
        </span>
      </div>
    ))}
  </div>
);
