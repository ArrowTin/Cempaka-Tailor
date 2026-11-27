import { langkahConfigurator, useConfigurator } from "./store";

/** Navigasi langkah berupa tombol, sehingga bisa dipakai dengan keyboard. */
export function Stepper() {
  const langkah = useConfigurator((state) => state.langkah);
  const keLangkah = useConfigurator((state) => state.keLangkah);

  return (
    <nav className="stepper" aria-label="Langkah desain">
      <ol>
        {langkahConfigurator.map(({ nomor, label }) => (
          <li key={nomor}>
            <button
              type="button"
              aria-current={langkah === nomor ? "step" : undefined}
              onClick={() => keLangkah(nomor)}
            >
              <span aria-hidden="true">{nomor}</span> {label}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
