import { GarmentViewer } from "../../three/garment";

export function Desain() {
  return (
    <main className="layout-container desain">
      <h1>Desain Pakaian Custom</h1>
      <p>Contoh: pilih bentuk, kain, motif, ukuran, lalu lihat pratinjau.</p>
      <GarmentViewer />
    </main>
  );
}
