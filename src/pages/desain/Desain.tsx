import {
  LangkahForm,
  Stepper,
  useConfigurator,
} from "../../features/configurator";
import { ModelPratinjau } from "../../features/configurator/ModelPratinjau";
import { Preview3D } from "../../three/core";
import "./desain.css";

export function Desain() {
  const langkah = useConfigurator((state) => state.langkah);
  const berikutnya = useConfigurator((state) => state.berikutnya);
  const sebelumnya = useConfigurator((state) => state.sebelumnya);

  return (
    <main className="layout-container desain">
      <h1>Desain Pakaian Custom</h1>
      <p>
        Contoh: pilih bentuk, kain, motif, ukuran, lalu lihat pratinjau. Semua
        pilihan hanya tersimpan di browser ini.
      </p>
      <div className="desain-grid">
        <div className="desain-kanvas">
          <Preview3D
            className="desain-preview"
            deskripsi={`Contoh pratinjau 3D pakaian pada langkah ${langkah} dari 5.`}
            fallbackAlasan="Pratinjau 3D dimatikan di perangkat ini; pilihan desain tetap bisa dipakai."
          >
            <ModelPratinjau />
          </Preview3D>
        </div>
        <section className="desain-panel" aria-labelledby="desain-panel-judul">
          <h2 id="desain-panel-judul">Panel desain</h2>
          <Stepper />
          <LangkahForm />
          <div className="navigasi-langkah">
            <button
              className="cta cta-secondary"
              type="button"
              onClick={sebelumnya}
              disabled={langkah === 1}
            >
              Sebelumnya
            </button>
            <button
              className="cta cta-primary"
              type="button"
              onClick={berikutnya}
              disabled={langkah === 5}
            >
              Berikutnya
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
