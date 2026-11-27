import { useState } from "react";
import { garments } from "../../content";
import { Preview3D } from "../core";
import { GarmentModel } from "./GarmentModel";
import "./garment-viewer.css";

/** Pratinjau bentuk dengan pilihan sederhana; store konfigurator menyusul T-009. */
export function GarmentViewer() {
  const [garmentId, setGarmentId] = useState(garments[0].id);
  const garment = garments.find((item) => item.id === garmentId) ?? garments[0];

  return (
    <section className="garment-viewer" aria-labelledby="garment-viewer-judul">
      <h2 id="garment-viewer-judul">Pilih bentuk (Contoh)</h2>
      <div className="garment-pilihan">
        {garments.map((item) => (
          <button
            key={item.id}
            type="button"
            className="garment-tombol"
            aria-pressed={item.id === garment.id}
            onClick={() => setGarmentId(item.id)}
          >
            {item.nama}
          </button>
        ))}
      </div>
      <Preview3D
        className="garment-preview"
        deskripsi={`Contoh model 3D ${garment.nama} yang bisa diganti bentuknya.`}
        fallbackAlasan="Pratinjau 3D dimatikan; pilihan bentuk tetap bisa diganti."
      >
        <GarmentModel model3d={garment.model3d} />
      </Preview3D>
      <p className="garment-status" aria-live="polite">
        Bentuk dipilih: {garment.nama}.
      </p>
    </section>
  );
}
