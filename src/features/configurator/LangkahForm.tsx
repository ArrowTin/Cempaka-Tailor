import {
  configFeatures,
  daftarUkuran,
  fabrics,
  garments,
  measurements,
  patterns,
  presetUkuran,
} from "../../content";
import { langkahConfigurator, useConfigurator } from "./store";
import { batasUkuran, validasiUkuran } from "./validasi";

/** Satu panel untuk kelima langkah; konten berganti sesuai nomor langkah. */
export function LangkahForm() {
  const { config, langkah } = useConfigurator();
  const {
    pilihBentuk,
    pilihKain,
    pilihMotif,
    pilihWarna,
    pilihUkuranPreset,
    ubahUkuran,
    aturUlang,
  } = useConfigurator();

  const bentuk = garments.find((item) => item.id === config.garmentId);
  const kain = fabrics.find((item) => item.id === config.fabricId);
  const motif = patterns.find((item) => item.id === config.patternId);
  const presetAktif =
    daftarUkuran.find((nama) =>
      Object.entries(presetUkuran[nama]).every(
        ([kunci, nilai]) => config.ukuran[kunci] === nilai,
      ),
    ) ?? "";
  const titikUkur = bentuk?.titikUkur ?? [];
  const judul = langkahConfigurator[langkah - 1]?.label ?? "Desain";

  if (langkah === 1) {
    return (
      <fieldset className="pilihan">
        <legend>Pilih bentuk ({judul})</legend>
        {garments.map((item) => (
          <label className="opsi" key={item.id}>
            <input
              type="radio"
              name="bentuk"
              value={item.id}
              checked={config.garmentId === item.id}
              onChange={() => pilihBentuk(item.id)}
            />
            <span>
              {item.nama}
              <small>
                {item.jenis} · {item.label}
              </small>
            </span>
          </label>
        ))}
      </fieldset>
    );
  }

  if (langkah === 2) {
    return (
      <fieldset className="pilihan">
        <legend>Pilih kain ({judul})</legend>
        {fabrics.map((item) => (
          <label className="opsi" key={item.id}>
            <input
              type="radio"
              name="kain"
              value={item.id}
              checked={config.fabricId === item.id}
              onChange={() => pilihKain(item.id)}
            />
            <span>
              {item.nama}
              <small>{item.catatan}</small>
            </span>
          </label>
        ))}
      </fieldset>
    );
  }

  if (langkah === 3) {
    return (
      <div className="pilihan">
        <fieldset>
          <legend>Pilih motif ({judul})</legend>
          {patterns.map((item) => (
            <label className="opsi" key={item.id}>
              <input
                type="radio"
                name="motif"
                value={item.id}
                checked={config.patternId === item.id}
                onChange={() => {
                  pilihMotif(item.id);
                  pilihWarna(item.warnaDasar);
                }}
              />
              <span>
                {item.nama}
                <small>
                  Generator: {item.generator} · {item.label}
                </small>
              </span>
            </label>
          ))}
        </fieldset>
        <label className="field">
          Warna dasar (Contoh)
          <input
            type="color"
            value={config.warna}
            onChange={(event) => pilihWarna(event.target.value)}
          />
        </label>
      </div>
    );
  }

  if (langkah === 4) {
    return (
      <div className="pilihan">
        <label className="field">
          Preset ukuran (Contoh)
          <select
            value={presetAktif}
            onChange={(event) => pilihUkuranPreset(event.target.value)}
          >
            <option value="">Ukuran manual (Contoh)</option>
            {daftarUkuran.map((nama) => (
              <option key={nama} value={nama}>
                {nama}
              </option>
            ))}
          </select>
        </label>
        {measurements
          .filter((item) => titikUkur.includes(item.kunci))
          .map((item) => (
            <label className="field" key={item.kunci}>
              {item.label} ({item.satuan})
              <input
                type="number"
                min={item.min}
                max={item.maks}
                step={1}
                value={config.ukuran[item.kunci] ?? item.min}
                onChange={(event) =>
                  ubahUkuran(
                    item.kunci,
                    validasiUkuran(item.kunci, Number(event.target.value)),
                  )
                }
              />
              <small>
                Rentang contoh: {item.min}–{item.maks} {item.satuan}
              </small>
            </label>
          ))}
        <p className="demo-note">
          Pratinjau 3D mengikuti ukuran ini; data tetap di browser ini.
        </p>
      </div>
    );
  }

  return (
    <div className="ringkasan">
      <h2>Ringkasan desain</h2>
      <dl>
        <dt>Bentuk</dt>
        <dd>{bentuk?.nama ?? "-"}</dd>
        <dt>Kain</dt>
        <dd>{kain?.nama ?? "-"}</dd>
        <dt>Motif</dt>
        <dd>{motif?.nama ?? "-"}</dd>
        <dt>Warna</dt>
        <dd>
          <span
            className="swatch"
            style={{ backgroundColor: config.warna }}
            aria-hidden="true"
          />
          {config.warna}
        </dd>
      </dl>
      <h3>Ukuran (Contoh)</h3>
      <ul>
        {measurements
          .filter((item) => titikUkur.includes(item.kunci))
          .map((item) => (
            <li key={item.kunci}>
              {item.label}: {config.ukuran[item.kunci] ?? "-"} {item.satuan} (
              {batasUkuran(item.kunci)?.min}–{batasUkuran(item.kunci)?.maks})
            </li>
          ))}
      </ul>
      <p className="demo-note">Fitur pemesanan belum aktif.</p>
      {configFeatures.whatsappCta ? (
        <a href="https://wa.me/" rel="noreferrer" target="_blank">
          Kirim ke WhatsApp
        </a>
      ) : null}
      <button className="cta cta-secondary" type="button" onClick={aturUlang}>
        Atur ulang
      </button>
    </div>
  );
}
