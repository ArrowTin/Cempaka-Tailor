import type { FeatureFlags } from "./types";

/** Semua fitur yang menunggu data/izin pemilik tetap mati pada versi demo. */
export const configFeatures: FeatureFlags = {
  whatsappCta: false,
  googleRating: false,
  realPhotos: false,
  orderSubmit: false,
  debugPerf: false,
};
