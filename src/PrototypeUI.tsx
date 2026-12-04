import { useEffect, useId, useRef, useState } from "react"
import { Badge, Button, Icon, Modal, type InventoryItem } from "./App"
import { useDemo } from "./DemoContext"
import { importColumns } from "./importTemplate"
import Pagination, { usePagination } from "./Pagination"

export function SearchField({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="search-field">
      <Icon name="search" size={19} />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

export function AppIdentity({ showLogo = true }: { showLogo?: boolean }) {
  return (
    <header className="app-identity">
      {showLogo && (
        <div className="identity-logo">
          <Icon name="box" size={27} />
        </div>
      )}
      <div>
        <strong>PTIK INVENTARIS</strong>
        <span>UNIVERSITAS NEGERI MANADO</span>
      </div>
      <span className="prototype-chip">Prototipe interaktif</span>
    </header>
  )
}

// Pola deterministik untuk presentasi; sengaja bukan QR yang dapat dipindai.
export function DummyQR({ code }: { code: string }) {
  let seed = 2166136261
  for (const character of code)
    seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0
  const cells: boolean[] = Array.from({ length: 625 }, () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return (seed >>> 0) % 2 === 0
  })
  return (
    <svg
      className="dummy-qr"
      viewBox="-3 -3 31 31"
      role="img"
      aria-label={`QR simulasi ${code}`}
      shapeRendering="crispEdges"
    >
      <rect x="-3" y="-3" width="31" height="31" fill="white" />
      {cells.map((filled, index) => {
        const x = index % 25,
          y = Math.floor(index / 25)
        if ((x < 8 && y < 8) || (x >= 17 && y < 8) || (x < 8 && y >= 17))
          return null
        return filled ? (
          <rect key={index} x={x} y={y} width="1" height="1" fill="#0a1425" />
        ) : null
      })}
      {[
        [0, 0],
        [18, 0],
        [0, 18],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#0a1425" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="white" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#0a1425" />
        </g>
      ))}
    </svg>
  )
}

export function ItemOverview({ item }: { item: InventoryItem }) {
  return (
    <div className="item-overview">
      {item.photoUrl ? (
        <img src={item.photoUrl} alt={item.name} />
      ) : (
        <div className="item-illustration">
          <Icon name="box" size={40} />
        </div>
      )}
      <div>
        <small className="code">{item.code}</small>
        <h3>{item.name}</h3>
        <p>
          {item.category} · {item.brand || item.name.split(" ")[0]}
        </p>
        <p>
          {item.specification || item.name} · Kondisi {item.condition || "Baik"}
        </p>
      </div>
    </div>
  )
}

export type Photo = {
  name: string
  url: string
}
const demoPhoto = (label: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="#edf3fc"/><ellipse cx="400" cy="390" rx="230" ry="28" fill="#d8e4f5"/><rect x="220" y="100" width="360" height="245" rx="18" fill="#17396e"/><rect x="235" y="115" width="330" height="210" rx="8" fill="#9ebeea"/><path d="M190 345h420l40 35H150z" fill="#738eaf"/><text x="400" y="440" text-anchor="middle" font-size="22" font-family="sans-serif" fill="#17396e">${label.replace(/[<>&"]/g, "")}</text><text x="400" y="48" text-anchor="middle" font-size="20" font-family="sans-serif" fill="#516783">DOKUMENTASI SIMULASI · PTIK INVENTARIS</text></svg>`,
  )}`

export function PhotoUpload({
  value,
  onChange,
  label,
  required = false,
  invalid = false,
}: {
  value: Photo | null
  onChange: (photo: Photo | null) => void
  label: string
  required?: boolean
  invalid?: boolean
}) {
  const id = useId(),
    input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState("")
  const pick = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      setError("Pilih gambar JPG, PNG, atau WebP maksimal 5 MB.")
      return
    }
    setError("")
    const reader = new FileReader()
    reader.onload = () =>
      onChange({ name: file.name, url: String(reader.result) })
    reader.onerror = () =>
      setError("Foto tidak dapat dibaca. Silakan pilih ulang.")
    reader.readAsDataURL(file)
  }
  return (
    <section
      className={`photo-upload ${invalid && !value ? "invalid" : ""}`}
      aria-labelledby={id}
    >
      <h3 id={id}>
        {label} {required && <span className="danger-text">*</span>}
      </h3>
      {value ? (
        <div className="photo-preview">
          <img src={value.url} alt={label} />
          <div>
            <strong>{value.name}</strong>
            <button
              type="button"
              className="link-btn"
              onClick={() => onChange(null)}
            >
              Hapus foto
            </button>
          </div>
        </div>
      ) : (
        <div className="photo-empty">
          <Icon name="camera" size={30} />
          <p>Dokumentasikan kondisi dan kelengkapan barang.</p>
        </div>
      )}
      <div className="inline-actions">
        <Button
          variant="secondary"
          icon="camera"
          onClick={() => {
            setError("")
            onChange({ name: "foto-simulasi.svg", url: demoPhoto(label) })
          }}
        >
          Ambil Foto
        </Button>
        <Button variant="secondary" onClick={() => input.current?.click()}>
          Pilih Foto
        </Button>
      </div>
      <input
        ref={input}
        aria-label={`Pilih ${label.toLowerCase()}`}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={(e) => {
          pick(e.target.files?.[0])
          e.target.value = ""
        }}
      />
      <p className="field-hint">
        Ambil Foto menggunakan ilustrasi demo, bukan kamera. Pilih Foto: JPG,
        PNG, WebP · maks. 5 MB.
      </p>
      {(error || (invalid && !value)) && (
        <p className="form-error" role="alert">
          {error || "Foto barang wajib dilampirkan."}
        </p>
      )}
    </section>
  )
}

export function CredentialImport() {
  const { users, importUsers, imported } = useDemo()
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [dragging, setDragging] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!busy) return
    const timer = window.setInterval(
      () => setProgress((p) => Math.min(100, p + 20)),
      180,
    )
    return () => window.clearInterval(timer)
  }, [busy])
  useEffect(() => {
    if (progress === 100 && busy) {
      importUsers()
      setBusy(false)
    }
  }, [progress, busy, importUsers])
  const pick = (candidate?: File) => {
    setError("")
    setBusy(false)
    setProgress(0)
    if (!candidate) return
    if (
      !/\.(xlsx|xls)$/i.test(candidate.name) ||
      candidate.size > 10 * 1024 * 1024 ||
      candidate.size === 0
    ) {
      setFile(null)
      setError(
        "Gunakan file .xlsx atau .xls yang tidak kosong, maksimal 10 MB.",
      )
      return
    }
    setFile(candidate)
  }
  return (
    <section className="credential-import">
      <div className="section-heading">
        <Icon name="report" />
        <div>
          <h3>Impor Pengguna dari Excel</h3>
          <p>Simulasi kredensial mahasiswa dan dosen.</p>
        </div>
      </div>
      <div
        className={`dropzone ${dragging ? "dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          pick(e.dataTransfer.files[0])
        }}
      >
        <Icon name="upload" size={28} />
        <strong>
          {file ? file.name : "Tarik dan lepas file Excel di sini"}
        </strong>
        <span>
          {file
            ? `${(file.size / 1024).toFixed(1)} KB · diproses sebagai simulasi`
            : ".xlsx atau .xls · maksimal 10 MB"}
        </span>
        <Button variant="secondary" onClick={() => input.current?.click()}>
          {file ? "Ganti File" : "Pilih File Excel"}
        </Button>
        <input
          ref={input}
          type="file"
          accept=".xlsx,.xls"
          aria-label="File Excel pengguna"
          hidden
          onChange={(e) => {
            pick(e.target.files?.[0])
            e.target.value = ""
          }}
        />
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {file && (
        <div className="import-actions">
          <progress
            value={progress}
            max="100"
            aria-label="Progres simulasi impor"
          />
          <span role="status">
            {busy
              ? `Simulasi unggahan ${progress}%`
              : progress === 100
                ? "Simulasi impor selesai"
                : "File siap untuk simulasi"}
          </span>
          <div className="inline-actions">
            <Button
              disabled={busy || progress === 100}
              onClick={() => {
                setProgress(0)
                setBusy(true)
              }}
            >
              Simulasikan Impor
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setFile(null)
                setBusy(false)
                setProgress(0)
                setError("")
              }}
            >
              Batalkan
            </Button>
          </div>
        </div>
      )}
      <p className="field-hint">
        <strong>Struktur kolom:</strong>{" "}
        {importColumns.map((column) => column.name).join(" · ")}.
      </p>
      <p className="info-note">
        Isi Excel tidak dibaca dan kata sandi tidak disimpan. Simulasi memuat 3
        profil contoh; semua akun demo menggunakan ptik123.
      </p>
      {imported && (
        <div className="checklist" role="status">
          <Icon name="check" />
          {users.length} profil dummy tersedia dan terhubung dengan identitas
          peminjam.
        </div>
      )}
    </section>
  )
}

export function SimulatedScanner({
  onSelect,
  onClose,
}: {
  onSelect: (item: InventoryItem) => void
  onClose: () => void
}) {
  const { items } = useDemo()
  const [scanning, setScanning] = useState<InventoryItem | null>(null)
  const [query, setQuery] = useState("")
  const search = query.trim().toLowerCase()
  const matches = items.filter((item) =>
    `${item.code} ${item.name}`.toLowerCase().includes(search),
  )
  const scannerPage = usePagination(matches, search, 3)
  useEffect(() => {
    if (!scanning) return
    const timer = window.setTimeout(() => onSelect(scanning), 1600)
    return () => window.clearTimeout(timer)
  }, [scanning, onSelect])
  return (
    <Modal
      title="Scan QR Code"
      subtitle="Pilih label barang untuk simulasi tanpa kamera."
      onClose={onClose}
    >
      <div className="student-modal-body scanner-body">
        <div className={scanning ? "scanner-feedback" : undefined} role="status">
          {scanning && (
            <>
              <div className="scanner-window scanning" aria-hidden="true">
                <DummyQR code={scanning.code} />
                <div className="scan-line" />
              </div>
              <div>
                <strong>Membaca label inventaris…</strong>
                <p>{scanning.code}</p>
              </div>
            </>
          )}
        </div>
        {!scanning && (
          <>
            <div className="scanner-search">
              <SearchField
                label="Cari label inventaris"
                value={query}
                onChange={setQuery}
                placeholder="Nama atau kode barang"
              />
            </div>
            <div className="scan-options" {...scannerPage.listProps}>
              {scannerPage.items.map((item) => (
                <button
                  type="button"
                  key={item.code}
                  onClick={() => setScanning(item)}
                >
                  <span className="scan-option-qr" aria-hidden="true">
                    <DummyQR code={item.code} />
                  </span>
                  <span className="scan-option-text">
                    <strong>{item.name}</strong>
                    <span className="scan-option-meta">
                      <small>{item.code}</small>
                      <Badge status={item.status} />
                    </span>
                  </span>
                  <Icon name="chevron" />
                </button>
              ))}
              {matches.length === 0 && (
                <p className="field-hint">Label inventaris tidak ditemukan.</p>
              )}
            </div>
            <Pagination
              controls={scannerPage.controls}
              label="hasil pencarian QR"
              unit="label"
              compact
            />
          </>
        )}
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
        </div>
      </div>
    </Modal>
  )
}
