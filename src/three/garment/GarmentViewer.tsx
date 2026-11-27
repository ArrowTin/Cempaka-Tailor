import { lazy, useState } from "react";
import { fabrics, garments, patterns } from "../../content";
import { Preview3D } from "../core";
import "./garment-viewer.css";

const GarmentModel = lazy(() => import("./GarmentModel"));

const WARNA_CONTOH = [
  { id: "kayu", nama: "Kayu (Contoh)", hex: "#7a4a2b" },
  { id: "lumut", nama: "Hijau Tua (Contoh)", hex: "#1c6b5e" },
  { id: "kuningan", nama: "Kuningan (Contoh)", hex: "#b4874a" },
  { id: "aram", nama: "Aram (Contoh)", hex: "#1b1917" },
  { id: "linen", nama: "Krem Linen (Contoh)", hex: "#e7dfd0" },
] as const;

/** Pratinjau bentuk, kain, motif, dan warna sederhana; store lengkap di T-009. */
export function GarmentViewer() {
  const [garmentId, setGarmentId] = useState(garments[0].id);
  const [fabricId, setFabricId] = useState(fabrics[0].id);
  const [patternId, setPatternId] = useState(patterns[0].id);
  const [warna, setWarna] = useState<string>(WARNA_CONTOH[0].hex);

  const garment = garments.find((item) => item.id === garmentId) ?? garments[0];
  const fabric = fabrics.find((item) => item.id === fabricId) ?? fabrics[0];
  const pattern = patterns.find((item) => item.id === patternId) ?? patterns[0];
  const warnaInfo =
    WARNA_CONTOH.find((item) => item.hex === warna) ?? WARNA_CONTOH[0];

  return (
    <section className="garment-viewer" aria-labelledby="garment-viewer-judul">
      <h2 id="garment-viewer-judul">
        Pratinjau bentuk, kain, &amp; motif (Contoh)
      </h2>

      <div className="garment-kelompok">
        <span className="garment-label">Bentuk</span>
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
      </div>

      <div className="garment-kelompok">
        <span className="garment-label">Kain</span>
        <div className="garment-pilihan">
          {fabrics.map((item) => (
            <button
              key={item.id}
              type="button"
              className="garment-tombol"
              aria-pressed={item.id === fabric.id}
              onClick={() => setFabricId(item.id)}
            >
              {item.nama}
            </button>
          ))}
        </div>
      </div>

      <div className="garment-kelompok">
        <span className="garment-label">Motif</span>
        <div className="garment-pilihan">
          {patterns.map((item) => (
            <button
              key={item.id}
              type="button"
              className="garment-tombol"
              aria-pressed={item.id === pattern.id}
              onClick={() => setPatternId(item.id)}
            >
              {item.nama}
            </button>
          ))}
        </div>
      </div>

      <div className="garment-kelompok">
        <span className="garment-label">Warna</span>
        <div className="garment-pilihan">
          {WARNA_CONTOH.map((item) => (
            <button
              key={item.id}
              type="button"
              className="garment-tombol"
              aria-pressed={item.hex === warnaInfo.hex}
              onClick={() => setWarna(item.hex)}
            >
              <span
                className="garment-swatch"
                style={{ backgroundColor: item.hex }}
                aria-hidden="true"
              />
              {item.nama}
            </button>
          ))}
        </div>
      </div>

      <Preview3D
        className="garment-preview"
        deskripsi={`Contoh model 3D ${garment.nama} dengan kain ${fabric.nama}, motif ${pattern.nama}, warna ${warnaInfo.nama}.`}
        fallbackAlasan="Pratinjau 3D dimatikan; pilihan bentuk, kain, dan motif tetap bisa diganti."
      >
        <GarmentModel
          model3d={garment.model3d}
          fabricId={fabric.id}
          patternId={pattern.id}
          warna={warnaInfo.hex}
        />
      </Preview3D>
      <p className="garment-status" aria-live="polite">
        Dipilih: {garment.nama} · {fabric.nama} · {pattern.nama} ·{" "}
        {warnaInfo.nama}.
      </p>
    </section>
  );
}
