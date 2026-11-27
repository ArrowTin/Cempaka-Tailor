/**
 * Jeda bertahap antar item reveal: 60ms per item, maksimum 240ms.
 * Total dengan durasi 360ms tetap di bawah 600ms (docs/02 bagian 6).
 */
export function revealDelay(index: number): number {
  if (!Number.isFinite(index) || index <= 0) {
    return 0;
  }
  return Math.min(index * 60, 240);
}
