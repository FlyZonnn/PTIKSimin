import { useState, type FormEvent } from "react"
import {
  Badge,
  Button,
  Icon,
  Modal,
  PageTitle,
  type AdminRequest,
  type InventoryItem,
} from "./App"
import { useDemo } from "./DemoContext"
import {
  DummyQR,
  ItemOverview,
  PhotoUpload,
  SearchField,
  type Photo,
} from "./PrototypeUI"
import Pagination, { usePagination } from "./Pagination"

const emptyItem: InventoryItem = {
  name: "",
  code: "",
  category: "Laptop",
  brand: "",
  specification: "",
  quantity: 1,
  condition: "Baik",
  location: "",
  description: "",
  status: "Tersedia",
}

export default function InventoryManager({
  requests,
  notify,
  onBorrow,
}: {
  requests: AdminRequest[]
  notify: (message: string) => void
  onBorrow: (code: string) => void
}) {
  const { items, setItems } = useDemo()
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("")
  const [category, setCategory] = useState("")
  const [selected, setSelected] = useState<InventoryItem | null>(null)
  const [mode, setMode] = useState<"detail" | "edit" | "qr" | "delete" | null>(
    null,
  )
  const [draft, setDraft] = useState<InventoryItem>(emptyItem)
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [error, setError] = useState("")
  const search = query.trim().toLowerCase()
  const hasFilters = Boolean(query || status || category)
  const resetFilters = () => {
    setQuery("")
    setStatus("")
    setCategory("")
  }
  const rows = items.filter(
    (item) =>
      `${item.name} ${item.code} ${item.brand}`
        .toLowerCase()
        .includes(search) &&
      (!status || item.status === status) &&
      (!category || item.category === category),
  )
  const inventoryPage = usePagination(
    rows,
    JSON.stringify([search, status, category]),
  )
  const inUse = (code: string) =>
    requests.some(
      (r) => r.code === code && !["Selesai", "Ditolak"].includes(r.status),
    )
  const close = () => {
    setMode(null)
    setSelected(null)
    setError("")
  }
  const edit = (item?: InventoryItem) => {
    setSelected(item || null)
    setDraft(item ? { ...item, quantity: 1 } : { ...emptyItem })
    setPhoto(
      item?.photoUrl ? { name: "foto-inventaris", url: item.photoUrl } : null,
    )
    setError("")
    setMode("edit")
  }
  const save = (e: FormEvent) => {
    e.preventDefault()
    const code = draft.code.trim().toUpperCase()
    const count = selected ? 1 : Number(draft.quantity)
    if (
      !draft.name.trim() ||
      !code ||
      !draft.brand?.trim() ||
      !draft.specification?.trim() ||
      !draft.location.trim() ||
      !draft.description?.trim()
    ) {
      setError("Lengkapi semua kolom wajib sebelum menyimpan.")
      return
    }
    if (
      !/^[A-Z0-9-]+$/.test(code) ||
      !Number.isInteger(count) ||
      count < 1 ||
      count > 50
    ) {
      setError(
        "Kode hanya huruf, angka, dan tanda hubung. Jumlah harus 1–50 unit.",
      )
      return
    }
    const codes = Array.from({ length: count }, (_, i) =>
      i === 0 ? code : `${code}-${String(i + 1).padStart(3, "0")}`,
    )
    if (
      codes.some((candidate) =>
        items.some(
          (item) => item.code === candidate && item.code !== selected?.code,
        ),
      )
    ) {
      setError(
        "Kode inventaris sudah digunakan. Setiap unit harus memiliki kode unik.",
      )
      return
    }
    const updated: InventoryItem = {
      ...draft,
      code,
      name: draft.name.trim(),
      quantity: 1,
      photoUrl: photo?.url,
      status:
        selected &&
        (inUse(selected.code) ||
          !["Tersedia", "Rusak"].includes(selected.status))
          ? selected.status
          : draft.condition === "Baik"
            ? "Tersedia"
            : "Rusak",
    }
    setItems((current) =>
      selected
        ? current.map((item) => (item.code === selected.code ? updated : item))
        : [
            ...current,
            ...codes.map((unitCode) => ({ ...updated, code: unitCode })),
          ],
    )
    notify(
      selected
        ? "Informasi barang berhasil diperbarui."
        : `${count} unit barang berhasil ditambahkan dengan kode dan label QR masing-masing.`,
    )
    close()
  }
  const show = (item: InventoryItem, view: "detail" | "qr" | "delete") => {
    setSelected(item)
    setMode(view)
    setError("")
  }
  const field = (key: keyof InventoryItem, value: string | number) =>
    setDraft((current) => ({ ...current, [key]: value }))
  return (
    <>
      <PageTitle
        eyebrow="MANAJEMEN ASET"
        title="Data Inventaris"
        subtitle="Kelola setiap unit barang, kondisi, lokasi, dan label QR inventaris."
        actions={
          <Button icon="plus" onClick={() => edit()}>
            Tambahkan Barang Baru
          </Button>
        }
      />
      <section className="panel">
        <div className="toolbar">
          <div className="result-count">
            <strong role="status">{rows.length} unit inventaris</strong>
            <span>Setiap unit memiliki kode unik dan status terkini</span>
          </div>
          <div className="inventory-filters">
            <SearchField
              label="Cari barang di Data Inventaris"
              placeholder="Cari nama, kode, atau merek…"
              value={query}
              onChange={setQuery}
            />
            <select
              aria-label="Filter kategori admin"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Semua kategori</option>
              {[...new Set(items.map((i) => i.category))].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              aria-label="Filter status admin"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Semua status</option>
              {[
                "Tersedia",
                "Dipesan",
                "Dipinjam",
                "Terlambat",
                "Rusak",
                "Hilang",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button type="button" className="catalog-reset" aria-disabled={!hasFilters}
              onClick={() => hasFilters && resetFilters()}>
              Atur Ulang Filter
            </button>
            <Button
              variant="secondary"
              onClick={() =>
                notify(
                  `${rows.length} unit inventaris berhasil disiapkan untuk diekspor.`,
                )
              }
            >
              Ekspor
            </Button>
          </div>
        </div>
        {rows.length ? (
          <div className="table-wrap" {...inventoryPage.listProps}>
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>KODE INVENTARIS</th>
                  <th>NAMA BARANG</th>
                  <th>KATEGORI</th>
                  <th>LOKASI</th>
                  <th>STATUS</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {inventoryPage.items.map((item) => (
                  <tr key={item.code}>
                    <td data-label="Kode inventaris">
                      <strong className="code">{item.code}</strong>
                    </td>
                    <td data-label="Nama barang">
                      <strong>{item.name}</strong>
                      <small>
                        {item.brand} · {item.condition}
                      </small>
                    </td>
                    <td data-label="Kategori">{item.category}</td>
                    <td data-label="Lokasi">{item.location}</td>
                    <td data-label="Status">
                      <Badge status={item.status} />
                    </td>
                    <td data-label="Aksi">
                      <div className="table-actions">
                        <button
                          className="row-action"
                          onClick={() => show(item, "detail")}
                        >
                          Lihat Detail
                        </button>
                        <button
                          className="row-action"
                          onClick={() => show(item, "qr")}
                        >
                          Lihat QR Code
                        </button>
                        <button
                          className="row-action"
                          onClick={() => edit(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="row-action danger-text"
                          onClick={() => show(item, "delete")}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty">
            <Icon name="search" size={30} />
            <h2>{hasFilters ? "Tidak ada barang yang cocok" : "Inventaris belum tersedia"}</h2>
            {hasFilters && <p>Coba kata kunci lain atau pilih Atur Ulang Filter untuk melihat semua barang.</p>}
          </div>
        )}
        <Pagination
          controls={inventoryPage.controls}
          label="data inventaris"
          unit="unit"
        />
      </section>
      {mode === "edit" && (
        <Modal
          title={selected ? "Edit Barang" : "Tambah Barang"}
          subtitle="Lengkapi informasi inventaris dengan benar"
          onClose={close}
        >
          <form onSubmit={save} noValidate>
            <div className="form-grid">
              <label className="wide">
                Nama barang <span>*</span>
                <input
                  name="itemName"
                  value={draft.name}
                  onChange={(e) => field("name", e.target.value)}
                />
              </label>
              <label>
                Kode inventaris <span>*</span>
                <input
                  name="itemCode"
                  value={draft.code}
                  readOnly={!!selected}
                  onChange={(e) => field("code", e.target.value)}
                  placeholder="INV-LPT-003"
                />
                <small className="field-hint">
                  Kode unik per unit; kode tersimpan tidak diubah.
                </small>
              </label>
              <label>
                Kategori <span>*</span>
                <select
                  value={draft.category}
                  onChange={(e) => field("category", e.target.value)}
                >
                  {[
                    "Laptop",
                    "Kamera",
                    "Proyektor",
                    "Audio",
                    "Tablet",
                    "Lainnya",
                  ].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Merek <span>*</span>
                <input
                  name="itemBrand"
                  value={draft.brand || ""}
                  onChange={(e) => field("brand", e.target.value)}
                />
              </label>
              <label>
                Model / spesifikasi <span>*</span>
                <input
                  name="itemSpecification"
                  value={draft.specification || ""}
                  onChange={(e) => field("specification", e.target.value)}
                />
              </label>
              <label>
                Jumlah barang <span>*</span>
                <input
                  name="itemQuantity"
                  type="number"
                  min="1"
                  max="50"
                  readOnly={!!selected}
                  value={draft.quantity}
                  onChange={(e) => field("quantity", Number(e.target.value))}
                />
              </label>
              <label>
                Kondisi <span>*</span>
                <select
                  value={draft.condition}
                  onChange={(e) => field("condition", e.target.value)}
                >
                  {["Baik", "Rusak ringan", "Rusak berat"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="wide">
                Lokasi penyimpanan <span>*</span>
                <input
                  name="itemLocation"
                  value={draft.location}
                  onChange={(e) => field("location", e.target.value)}
                />
              </label>
              <label className="wide">
                Deskripsi barang <span>*</span>
                <textarea
                  name="itemDescription"
                  value={draft.description || ""}
                  onChange={(e) => field("description", e.target.value)}
                />
              </label>
              <div className="wide">
                <PhotoUpload
                  label="Foto inventaris (opsional)"
                  value={photo}
                  onChange={setPhoto}
                />
              </div>
            </div>
            {!selected && Number(draft.quantity) > 1 && (
              <p className="info-note">
                Setiap unit mendapat label sendiri: {draft.code || "KODE"},{" "}
                {draft.code || "KODE"}-002, dan seterusnya.
              </p>
            )}
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <div className="modal-actions">
              <Button variant="secondary" onClick={close}>
                Batal
              </Button>
              <Button type="submit" icon="check">
                Simpan
              </Button>
            </div>
          </form>
        </Modal>
      )}
      {selected && mode === "detail" && (
        <Modal title="Detail Barang" subtitle={selected.code} onClose={close}>
          <div className="student-modal-body">
            <ItemOverview item={selected} />
            <dl className="detail-list">
              {[
                ["Kode inventaris", selected.code],
                ["Lokasi penyimpanan", selected.location],
                ["Kondisi", selected.condition || "Baik"],
                ["Jumlah", "1 unit · kode unik"],
                [
                  "Deskripsi",
                  selected.description || "Peralatan akademik PTIK.",
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <Badge status={selected.status} />
            <div className="modal-actions">
              <Button variant="secondary" onClick={() => setMode("qr")}>
                Lihat QR Code
              </Button>
              <Button variant="secondary" onClick={() => edit(selected)}>
                Edit Barang
              </Button>
              {selected.status === "Tersedia" && (
                <Button
                  onClick={() => {
                    onBorrow(selected.code)
                    close()
                  }}
                >
                  Pinjamkan Barang
                </Button>
              )}
            </div>
          </div>
        </Modal>
      )}
      {selected && mode === "qr" && (
        <Modal
          title="Label QR Inventaris"
          subtitle="Identitas digital untuk satu unit inventaris"
          onClose={close}
        >
          <div className="student-modal-body">
            <div className="qr-label">
              <span>PTIK INVENTARIS · UNIMA</span>
              <DummyQR code={selected.code} />
              <strong className="code">{selected.code}</strong>
              <h3>{selected.name}</h3>
              <p>{selected.location}</p>
              <small>QR INVENTARIS · 1 UNIT</small>
            </div>
            <p className="field-hint">
              Setiap unit memiliki pola label berdasarkan kode inventaris yang
              unik.
            </p>
            <div className="modal-actions">
              <Button
                variant="secondary"
                icon="download"
                onClick={() =>
                  notify(
                    `Label ${selected.code} berhasil diunduh.`,
                  )
                }
              >
                Unduh QR Code
              </Button>
              <Button
                icon="print"
                onClick={() =>
                  notify(
                    `Label ${selected.code} siap dicetak.`,
                  )
                }
              >
                Cetak QR Code
              </Button>
            </div>
          </div>
        </Modal>
      )}
      {selected && mode === "delete" && (
        <Modal title="Hapus Barang?" subtitle={selected.code} onClose={close}>
          <div className="student-modal-body">
            <ItemOverview item={selected} />
            {inUse(selected.code) ||
            ["Dipinjam", "Terlambat"].includes(selected.status) ? (
              <p className="warning-note">
                Barang masih terkait pengajuan atau peminjaman aktif. Selesaikan
                prosesnya sebelum menghapus barang.
              </p>
            ) : (
              <p>
                Hapus {selected.name} dari katalog inventaris? Riwayat transaksi yang
                selesai tetap tersedia.
              </p>
            )}
            <div className="modal-actions">
              <Button variant="secondary" onClick={close}>
                Batal
              </Button>
              <Button
                variant="danger"
                disabled={
                  inUse(selected.code) ||
                  ["Dipinjam", "Terlambat"].includes(selected.status)
                }
                onClick={() => {
                  setItems((current) =>
                    current.filter((i) => i.code !== selected.code),
                  )
                  notify("Barang berhasil dihapus dari inventaris.")
                  close()
                }}
              >
                Hapus Barang
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
