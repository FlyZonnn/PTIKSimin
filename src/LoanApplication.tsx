import { useState } from "react"
import { Badge, Button, Icon, PageTitle, type InventoryItem } from "./App"
import { useDemo } from "./DemoContext"
import { campusDate } from "./loanTimeline"
import {
  ItemOverview,
  PhotoUpload,
  SimulatedScanner,
  type Photo,
} from "./PrototypeUI"

export type ApplicationData = {
  item: InventoryItem
  start: string
  due: string
  purpose: string
  additional: string
  photo: Photo
}
const steps = [
  "Scan QR",
  "Informasi barang",
  "Identitas",
  "Detail pinjam",
  "Foto barang",
  "Konfirmasi",
]
const nextStepLabels: Record<number, string> = {
  2: "Lanjut ke Identitas",
  3: "Isi Detail Peminjaman",
  4: "Tambahkan Foto Barang",
  5: "Tinjau Pengajuan",
  6: "Kirim Pengajuan Sekarang",
}

export default function LoanApplication({
  initialItem,
  onSubmit,
  onCancel,
}: {
  initialItem: InventoryItem | null
  onSubmit: (data: ApplicationData) => void
  onCancel: () => void
}) {
  const { profile, items } = useDemo()
  const [item, setItem] = useState<InventoryItem | null>(initialItem)
  const [step, setStep] = useState(initialItem ? 2 : 1)
  const [scanner, setScanner] = useState(false)
  const today = campusDate()
  const [start, setStart] = useState(today)
  const [due, setDue] = useState("")
  const [purpose, setPurpose] = useState("")
  const [additional, setAdditional] = useState("")
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [error, setError] = useState("")
  const available =
    item && items.some((i) => i.code === item.code && i.status === "Tersedia")
  const next = () => {
    setError("")
    if (step === 1 && !item) {
      setError("Scan atau pilih label inventaris terlebih dahulu.")
      return
    }
    if (step === 2 && !available) {
      setError("Barang tidak tersedia. Silakan scan label barang lain.")
      return
    }
    if (
      step === 4 &&
      (!start || !due || !purpose.trim() || start < today || due < start)
    ) {
      setError(
        "Lengkapi tanggal dan keperluan. Pilih tanggal pinjam mulai hari ini dan tanggal kembali yang tidak mendahului tanggal pinjam.",
      )
      return
    }
    if (step === 5 && !photo) {
      setError("Foto kondisi barang wajib dilampirkan sebelum melanjutkan.")
      return
    }
    if (step === 6) {
      if (!item || !photo || !available) {
        setError("Barang tidak lagi tersedia. Silakan pilih barang lain.")
        return
      }
      onSubmit({ item, start, due, purpose, additional, photo })
      return
    }
    setStep((current) => current + 1)
  }
  return (
    <>
      <PageTitle
        eyebrow="Layanan Peminjam"
        title="Ajukan Peminjaman"
        subtitle="Lengkapi setiap langkah agar pengajuan dapat segera ditinjau Admin."
        actions={
          <Button variant="secondary" onClick={onCancel}>
            Batalkan dan Kembali
          </Button>
        }
      />
      <ol className="process-steps" aria-label="Tahapan pengajuan">
        {steps.map((label, i) => (
          <li
            key={label}
            className={
              i + 1 === step ? "current" : i + 1 < step ? "complete" : ""
            }
            aria-current={i + 1 === step ? "step" : undefined}
          >
            <span>
              {i + 1 < step ? <Icon name="check" size={16} /> : i + 1}
            </span>
            <strong>{label}</strong>
          </li>
        ))}
      </ol>
      <section
        className={`panel application-panel${step === 1 ? " application-panel--scan" : ""}`}
      >
        {step > 1 && (
          <div className="panel-head">
            <div>
              <p>LANGKAH {step} DARI 6</p>
              <h2>{steps[step - 1]}</h2>
            </div>
            <span className="badge badge-dipinjam">Pengajuan baru</span>
          </div>
        )}
        <div className="application-body">
          {step === 1 && (
            <div className="scan-start">
              <div className="scan-start-intro">
                <p className="scan-start-step">Langkah 1 dari 6</p>
                <h2>Pindai label inventaris</h2>
                <p>
                  Cari dan pilih label berdasarkan nama atau kode barang untuk
                  memulai pengajuan.
                </p>
              </div>
              <div className="scan-start-art" aria-hidden="true">
                <span className="scan-symbol">
                  <Icon name="qr" size={64} />
                </span>
                <span className="scan-art-caption">Label inventaris</span>
              </div>
              <div className="scan-start-actions">
                <Button icon="qr" onClick={() => setScanner(true)}>
                  Pilih Label Inventaris
                </Button>
              </div>
            </div>
          )}
          {step === 2 && item && (
            <>
              <ItemOverview item={item} />
              <dl className="detail-list">
                <div>
                  <dt>Kode inventaris</dt>
                  <dd>{item.code}</dd>
                </div>
                <div>
                  <dt>Lokasi</dt>
                  <dd>{item.location}</dd>
                </div>
                <div>
                  <dt>Kondisi</dt>
                  <dd>{item.condition || "Baik"}</dd>
                </div>
                <div>
                  <dt>Ketersediaan</dt>
                  <dd>
                    <Badge status={item.status} />
                  </dd>
                </div>
              </dl>
              <Button
                variant="secondary"
                icon="qr"
                onClick={() => setScanner(true)}
              >
                Pilih Barang Lain
              </Button>
              {!available && (
                <p className="warning-note">
                  Unit ini belum dapat diajukan. Pilih unit berstatus Tersedia.
                </p>
              )}
            </>
          )}
          {step === 3 && (
            <>
              <div className="checklist">
                <Icon name="check" />
                Identitas terisi otomatis dari profil yang dikelola Admin.
              </div>
              <div className="form-grid identity-fields">
                {[
                  ["Nama lengkap", profile.name],
                  ["NIM/NIP", profile.nim],
                  ["Email kampus", profile.email],
                  ["Jenis pengguna", profile.kind],
                ].map(([label, value]) => (
                  <label key={label}>
                    {label}
                    <input readOnly value={value} />
                  </label>
                ))}
              </div>
              <p className="field-hint">
                Data tidak perlu diketik ulang. Hubungi Admin jika terdapat
                informasi yang perlu diperbarui.
              </p>
            </>
          )}
          {step === 4 && (
            <div className="form-grid">
              <label>
                Tanggal peminjaman <span>*</span>
                <input
                  name="loanStart"
                  type="date"
                  min={today}
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                />
              </label>
              <label>
                Rencana pengembalian <span>*</span>
                <input
                  name="loanDue"
                  type="date"
                  min={start}
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                />
              </label>
              <label className="wide">
                Keperluan peminjaman <span>*</span>
                <textarea
                  name="loanPurpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="Jelaskan kegiatan dan tujuan penggunaan barang"
                />
              </label>
              <label className="wide">
                Keterangan tambahan (opsional)
                <textarea
                  name="loanAdditional"
                  value={additional}
                  onChange={(e) => setAdditional(e.target.value)}
                  placeholder="Kelengkapan atau catatan lainnya"
                />
              </label>
            </div>
          )}
          {step === 5 && (
            <PhotoUpload
              label="Foto barang sebelum peminjaman"
              required
              value={photo}
              onChange={setPhoto}
              invalid={!!error}
            />
          )}
          {step === 6 && item && (
            <div className="confirmation-summary">
              <div className="checklist">
                <Icon name="check" />
                Pastikan seluruh informasi sudah benar sebelum dikirim ke Admin.
              </div>
              <ItemOverview item={item} />
              <dl className="detail-list">
                {[
                  ["Peminjam", `${profile.name} · ${profile.nim}`],
                  [
                    "Email / jenis pengguna",
                    `${profile.email} · ${profile.kind}`,
                  ],
                  ["Periode", `${start} s.d. ${due}`],
                  ["Keperluan", purpose],
                  ["Keterangan tambahan", additional || "Tidak ada"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {photo && (
                <figure className="confirmation-photo">
                  <img src={photo.url} alt="Dokumentasi sebelum peminjaman" />
                  <figcaption>{photo.name}</figcaption>
                </figure>
              )}
              <p className="info-note">
                Pengajuan belum aktif. Admin harus menyetujui dan mencatat
                penyerahan barang terlebih dahulu.
              </p>
            </div>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>
        {step > 1 && (
          <div className="modal-actions">
            <Button
              variant="secondary"
              onClick={() => {
                setStep((current) => current - 1)
                setError("")
              }}
            >
              Kembali
            </Button>
            <Button icon={step === 6 ? "check" : "arrow"} onClick={next}>
              {nextStepLabels[step]}
            </Button>
          </div>
        )}
      </section>
      {scanner && (
        <SimulatedScanner
          onClose={() => setScanner(false)}
          onSelect={(scanned) => {
            setItem(scanned)
            setScanner(false)
            setStep(2)
            setError("")
          }}
        />
      )}
    </>
  )
}
