import { lazy } from "react";
import { PageMeta } from "../../components/PageMeta";
import { garments } from "../../content";
import {
  LangkahForm,
  Stepper,
  useConfigurator,
} from "../../features/configurator";
import { skalaModel } from "../../features/configurator/size";
import { Preview3D } from "../../three/core";
import "./desain.css";

const GarmentModel = lazy(() => import("../../three/garment/GarmentModel"));

export function Desain() {
  const langkah = useConfigurator((state) => state.langkah);
  const config = useConfigurator((state) => state.config);
  const berikutnya = useConfigurator((state) => state.berikutnya);
  const sebelumnya = useConfigurator((state) => state.sebelumnya);
  const bentuk = garments.find((item) => item.id === config.garmentId);

  return (
    <main className="layout-container desain">
      <PageMeta
        title="Desain Pakaian Custom 3D — Cempaka Tailor"
        description="Atur bentuk, kain, motif, dan ukuran pakaian custom, lalu lihat pratinjau 3D. Contoh demo."
      />
      <h1>Desain Pakaian Custom</h1>
      <p>
        Contoh: pilih bentuk, kain, motif, ukuran, lalu lihat pratinjau. Semua
        pilihan hanya tersimpan di browser ini.
      </p>
      <div className="desain-grid">
        <div className="desain-kanvas">
          <Preview3D
            className="desain-preview"
            deskripsi={`Contoh model 3D ${bentuk?.nama ?? "pakaian"} pada langkah ${langkah} dari 5.`}
            fallbackAlasan="Pratinjau 3D dimatikan di perangkat ini; pilihan desain tetap bisa dipakai."
          >
            <GarmentModel
              model3d={bentuk?.model3d ?? garments[0].model3d}
              fabricId={config.fabricId}
              patternId={config.patternId}
              warna={config.warna}
              skala={skalaModel(config.ukuran, bentuk?.model3d)}
            />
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
