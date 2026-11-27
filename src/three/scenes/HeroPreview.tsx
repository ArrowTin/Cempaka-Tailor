import { lazy, Suspense } from "react";
import { Preview3D } from "../core";
import { HeroPoster } from "./HeroPoster";
import "./hero.css";

const HeroScene = lazy(() => import("./HeroScene"));

/**
 * Pratinjau hero beranimasi. `HeroScene` dimuat terpisah agar three.js tetap
 * berada di chunk lazy dan tidak membebani JS awal.
 */
export function HeroPreview() {
  return (
    <Preview3D
      className="hero-preview"
      deskripsi="Contoh model 3D kemeja yang berputar pelan sebagai pratinjau desain."
      fallbackAlasan="Pratinjau 3D dimatikan; gambar contoh tetap ditampilkan."
      frameloop="always"
      poster={<HeroPoster />}
    >
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
    </Preview3D>
  );
}
