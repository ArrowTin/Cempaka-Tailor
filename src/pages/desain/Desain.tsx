import { Preview3D } from "../../three/core";
import "./desain.css";

function PlaceholderScene() {
  return (
    <mesh rotation={[0, -0.35, 0]}>
      <boxGeometry args={[1.1, 1.5, 0.35]} />
      <meshStandardMaterial color="#8c5a3c" roughness={0.65} />
    </mesh>
  );
}

export function Desain() {
  return (
    <main className="layout-container desain">
      <h1>Desain Pakaian Custom</h1>
      <p>Contoh: pilih bentuk, kain, motif, ukuran, lalu lihat pratinjau.</p>
      <Preview3D
        className="desain-preview"
        deskripsi="Contoh pratinjau 3D pakaian; model pakaian final menyusul."
        fallbackAlasan="Pratinjau 3D dimatikan di perangkat ini; pilihan desain tetap bisa dipakai."
      >
        <PlaceholderScene />
      </Preview3D>
    </main>
  );
}
