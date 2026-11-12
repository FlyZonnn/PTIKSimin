import { FormEvent, ReactNode, useMemo, useState } from "react"

type Page = "dashboard" | "inventory" | "transactions"
type Status = "Tersedia" | "Dipinjam" | "Terlambat" | "Rusak" | "Hilang"
type IconName = "grid" | "box" | "swap" | "report" | "search" | "bell" | "plus" | "arrow" | "check" | "close" | "return" | "chevron"
export type AdminRequest = {
  id: string
  borrower: string
  identity: string
  item: string
  code: string
  start: string
  due: string
  purpose: string
  status: string
  photoName?: string
  photoUrl?: string
  returnCondition?: string
  returnNote?: string
  returnPhotoName?: string
  returnPhotoUrl?: string
}

const inventory: {
  code: string
  name: string
  category: string
  location: string
  status: Status
}[] = [
  {
    code: "PTIK-LAP-024",
    name: "MacBook Pro 14” M2",
    category: "Laptop",
    location: "Lab Multimedia",
    status: "Dipinjam",
  },
  {
    code: "PTIK-CAM-011",
    name: "Sony Alpha A6400",
    category: "Kamera",
    location: "Ruang Peralatan",
    status: "Terlambat",
  },
  {
    code: "PTIK-PRO-008",
    name: "Proyektor Epson EB-X06",
    category: "Proyektor",
    location: "Gudang A",
    status: "Tersedia",
  },
  {
    code: "PTIK-AUD-016",
    name: "Wireless Microphone",
    category: "Audio",
    location: "Studio PTIK",
    status: "Rusak",
  },
  {
    code: "PTIK-TAB-007",
    name: "iPad Air 5th Gen",
    category: "Tablet",
    location: "Lab Multimedia",
    status: "Hilang",
  },
  {
    code: "PTIK-LAP-019",
    name: "Lenovo ThinkPad E14",
    category: "Laptop",
    location: "Lab Jaringan",
    status: "Tersedia",
  },
]

const transactions = [
  {
    id: "TRX-2025-00841",
    borrower: "Rizky Aditya",
    nim: "K3522068",
    item: "Sony Alpha A6400",
    code: "PTIK-CAM-011",
    start: "10 Jun 2025",
    due: "13 Jun 2025",
    status: "Terlambat" as Status,
  },
  {
    id: "TRX-2025-00845",
    borrower: "Nadia Putri",
    nim: "K3522051",
    item: "MacBook Pro 14” M2",
    code: "PTIK-LAP-024",
    start: "16 Jun 2025",
    due: "20 Jun 2025",
    status: "Dipinjam" as Status,
  },
  {
    id: "TRX-2025-00837",
    borrower: "Dimas Pratama",
    nim: "K3522019",
    item: "Proyektor Epson EB-X06",
    code: "PTIK-PRO-008",
    start: "12 Jun 2025",
    due: "14 Jun 2025",
    status: "Tersedia" as Status,
  },
]

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    box: (
      <>
        <path d="m21 8-9-5-9 5 9 5 9-5Z" />
        <path d="m3 8 9 5 9-5" />
        <path d="M12 13v9" />
        <path d="m21 8v10l-9 5-9-5V8" />
      </>
    ),
    swap: (
      <>
        <path d="M17 3l4 4-4 4" />
        <path d="M3 7h18" />
        <path d="m7 21-4-4 4-4" />
        <path d="M21 17H3" />
      </>
    ),
    report: (
      <>
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-7" />
        <path d="M22 19V3" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    arrow: (
      <>
        <path d="m9 18 6-6-6-6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
    return: (
      <>
        <path d="m9 14-4-4 4-4" />
        <path d="M5 10h10a5 5 0 0 1 0 10h-3" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
  }
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode
  variant?: "primary" | "secondary" | "danger" | "ghost"
  icon?: IconName
  onClick?: () => void
  type?: "button" | "submit"
  disabled?: boolean
}) {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {icon && <Icon name={icon} size={17} />}
      <span>{children}</span>
    </button>
  )
}

function Badge({ status }: { status: Status }) {
  return (
    <span className={`badge badge-${status.toLowerCase()}`}>
      <i />
      {status === "Tersedia" ? "Tersedia" : status}
    </span>
  )
}

function Modal({
  title,
  subtitle,
  children,
  onClose,
}: {
  title: string
  subtitle: string
  children: ReactNode
  onClose: () => void
}) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <h2 id="modal-title">{title}</h2>
            <p>{subtitle}</p>
          </div>
          <button
            className="icon-btn"
            aria-label="Tutup dialog"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}

export { Icon, Button, Badge, Modal, PageTitle, inventory }

export default function AdminApp({
  onLogout,
  pendingRequests = [],
  onUpdateRequest,
}: {
  onLogout: () => void
  pendingRequests?: AdminRequest[]
  onUpdateRequest?: (id: string, status: string, note?: string) => void
}) {
  const [page, setPage] = useState<Page>("dashboard")
  const [query, setQuery] = useState("")
  const [modal, setModal] = useState<"borrow" | "return" | null>(null)
  const [toast, setToast] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [condition, setCondition] = useState("Baik dan lengkap")
  const [role, setRole] = useState("Administrator")

  const filtered = useMemo(
    () =>
      inventory.filter((x) =>
        `${x.code} ${x.name} ${x.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  )
  const navigate = (next: Page) => {
    setPage(next)
    setQuery("")
  }
  const notify = (message: string) => {
    setModal(null)
    setToast(message)
    setTimeout(() => setToast(""), 3500)
  }
  const submitBorrow = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    const data = new FormData(e.currentTarget)
    if (!data.get("borrower") || !data.get("item") || !data.get("due")) return
    notify("Peminjaman TRX-2025-00846 berhasil dicatat.")
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">P</div>
          <div>
            <strong>PTIK</strong>
            <span>Inventaris</span>
          </div>
        </div>
        <nav aria-label="Navigasi utama">
          <span className="nav-label">MENU UTAMA</span>
          <button
            className={page === "dashboard" ? "active" : ""}
            onClick={() => navigate("dashboard")}
          >
            <Icon name="grid" />
            Dasbor
          </button>
          <button
            className={page === "inventory" ? "active" : ""}
            onClick={() => navigate("inventory")}
          >
            <Icon name="box" />
            Data Inventaris
          </button>
          <button
            className={page === "transactions" ? "active" : ""}
            onClick={() => navigate("transactions")}
          >
            <Icon name="swap" />
            Peminjaman & Pengembalian <span className="nav-count">3</span>
          </button>
          <span className="nav-label">PELAPORAN</span>
          <button>
            <Icon name="report" />
            Laporan
          </button>
          <span className="nav-label">AKUN</span>
          <button onClick={onLogout}>
            <Icon name="return" />
            Keluar
          </button>
        </nav>
        <div className="sidebar-foot">
          <div className="help">
            <strong>Butuh bantuan?</strong>
            <span>Panduan pengelolaan inventaris</span>
            <button>
              Pusat Bantuan <Icon name="arrow" size={14} />
            </button>
          </div>
          <div className="version">
            Sistem Inventaris PTIK <span>v2.4</span>
          </div>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div className="global-search">
            <Icon name="search" />
            <input
              aria-label="Pencarian global"
              placeholder="Cari kode, nama barang, atau peminjam..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <kbd>⌘ K</kbd>
          </div>
          <button className="icon-btn notification" aria-label="Notifikasi">
            <Icon name="bell" />
            <i />
          </button>
          <div className="user">
            <div className="avatar">AS</div>
            <div>
              <strong>Andi Saputra</strong>
              <select
                aria-label="Pilih peran"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option>Administrator</option>
                <option>Petugas</option>
              </select>
            </div>
            <span>⌄</span>
          </div>
        </header>

        <div className="content">
          {page === "dashboard" && (
            <Dashboard
              onPage={navigate}
              onBorrow={() => setModal("borrow")}
              onReturn={() => setModal("return")}
              role={role}
            />
          )}
          {page === "inventory" && (
            <Inventory
              rows={filtered}
              query={query}
              onBorrow={() => setModal("borrow")}
            />
          )}
          {page === "transactions" && (
            <Transactions
              onReturn={() => setModal("return")}
              role={role}
              requests={pendingRequests}
              onUpdate={(id, status, note) => {
                onUpdateRequest?.(id, status, note)
                notify(`${id} berhasil diperbarui menjadi ${status}.`)
              }}
            />
          )}
        </div>
      </main>

      {modal === "borrow" && (
        <Modal
          title="Catat Peminjaman Baru"
          subtitle="Pastikan identitas peminjam dan barang sudah sesuai."
          onClose={() => setModal(null)}
        >
          <form onSubmit={submitBorrow}>
            <div className="form-grid">
              <label className="wide">
                Peminjam <span>*</span>
                <input
                  name="borrower"
                  placeholder="Cari NIM atau nama mahasiswa"
                  aria-invalid={submitted}
                />
                {submitted && <small>Data peminjam wajib dipilih.</small>}
              </label>
              <label className="wide">
                Barang <span>*</span>
                <select name="item" defaultValue="" aria-invalid={submitted}>
                  <option value="" disabled>
                    Pilih barang yang tersedia
                  </option>
                  <option>PTIK-PRO-008 — Proyektor Epson EB-X06</option>
                  <option>PTIK-LAP-019 — Lenovo ThinkPad E14</option>
                </select>
                {submitted && <small>Pilih satu barang tersedia.</small>}
              </label>
              <label>
                Tanggal pinjam
                <input value="18 Juni 2025" readOnly />
              </label>
              <label>
                Batas kembali <span>*</span>
                <input name="due" type="date" min="2025-06-18" />
              </label>
              <label className="wide">
                Keperluan
                <textarea
                  name="purpose"
                  placeholder="Contoh: Dokumentasi kegiatan seminar"
                />
              </label>
            </div>
            <div className="info-note">
              <Icon name="check" />
              <span>
                Hanya barang berstatus <strong>Tersedia</strong> yang dapat
                dipinjam.
              </span>
            </div>
            <div className="modal-actions">
              <Button variant="secondary" onClick={() => setModal(null)}>
                Batal
              </Button>
              <Button type="submit" icon="check">
                Konfirmasi Peminjaman
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {modal === "return" && (
        <Modal
          title="Verifikasi Pengembalian"
          subtitle="TRX-2025-00841 · PTIK-CAM-011"
          onClose={() => setModal(null)}
        >
          <div className="return-summary">
            <div>
              <span>Peminjam</span>
              <strong>
                {role === "Administrator"
                  ? "Rizky Aditya · K3522068"
                  : "Rizky A. · Identitas terbatas"}
              </strong>
            </div>
            <div>
              <span>Terlambat</span>
              <strong className="danger-text">5 hari</strong>
            </div>
          </div>
          <div className="form-grid">
            <label className="wide">
              Kondisi saat dikembalikan <span>*</span>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                <option>Baik dan lengkap</option>
                <option>Rusak ringan</option>
                <option>Rusak berat</option>
                <option>Komponen tidak lengkap</option>
              </select>
            </label>
            {condition !== "Baik dan lengkap" && (
              <label className="wide">
                Catatan pemeriksaan <span>*</span>
                <textarea placeholder="Jelaskan kerusakan atau komponen yang tidak lengkap" />
              </label>
            )}
          </div>
          <div
            className={
              condition === "Baik dan lengkap" ? "checklist" : "warning-note"
            }
          >
            <Icon
              name={condition === "Baik dan lengkap" ? "check" : "report"}
            />
            <span>
              {condition === "Baik dan lengkap"
                ? "Barang dan kelengkapan telah diperiksa petugas."
                : "Status barang akan otomatis diubah menjadi Rusak dan ditandai untuk tindak lanjut."}
            </span>
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setModal(null)}>
              Batal
            </Button>
            <Button
              icon="return"
              onClick={() =>
                notify(
                  condition === "Baik dan lengkap"
                    ? "Pengembalian berhasil diverifikasi. Barang kini tersedia."
                    : "Pengembalian dicatat dan laporan kerusakan dibuat.",
                )
              }
            >
              Selesaikan Pengembalian
            </Button>
          </div>
        </Modal>
      )}
      {toast && (
        <div className="toast" role="status">
          <span>
            <Icon name="check" />
          </span>
          <div>
            <strong>Berhasil</strong>
            <p>{toast}</p>
          </div>
          <button aria-label="Tutup pesan" onClick={() => setToast("")}>
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

function PageTitle({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow: string
  title: string
  subtitle: string
  actions?: ReactNode
}) {
  return (
    <div className="page-title">
      <div>
        <span>{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {actions && <div className="title-actions">{actions}</div>}
    </div>
  )
}

function Dashboard({
  onPage,
  onBorrow,
  onReturn,
  role,
}: {
  onPage: (p: Page) => void
  onBorrow: () => void
  onReturn: () => void
  role: string
}) {
  return (
    <>
      <PageTitle
        eyebrow="RABU, 18 JUNI 2025"
        title="Selamat datang, Andi"
        subtitle="Berikut ringkasan inventaris dan aktivitas hari ini."
        actions={
          <>
            <Button variant="secondary" icon="return" onClick={onReturn}>
              Proses Pengembalian
            </Button>
            <Button icon="plus" onClick={onBorrow}>
              Peminjaman Baru
            </Button>
          </>
        }
      />
      <section className="stats">
        {[
          ["Total Inventaris", "248", "12 kategori", "box", "navy"],
          ["Tersedia", "186", "75% dari total", "check", "green"],
          ["Sedang Dipinjam", "42", "8 jatuh tempo hari ini", "swap", "blue"],
          [
            "Perlu Tindakan",
            "20",
            "5 terlambat · 15 rusak/hilang",
            "report",
            "red",
          ],
        ].map((s) => (
          <article key={s[0]}>
            <div className={`stat-icon ${s[4]}`}>
              <Icon name={s[3] as IconName} />
            </div>
            <div>
              <span>{s[0]}</span>
              <strong>{s[1]}</strong>
              <small>{s[2]}</small>
            </div>
          </article>
        ))}
      </section>
      <div className="dashboard-grid">
        <section className="panel activity-panel">
          <div className="panel-head">
            <div>
              <h2>Perlu ditindaklanjuti</h2>
              <p>Prioritas transaksi aktif berdasarkan tenggat.</p>
            </div>
            <button className="link-btn" onClick={() => onPage("transactions")}>
              Lihat semua <Icon name="arrow" size={15} />
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>PEMINJAM</th>
                  <th>BARANG</th>
                  <th>BATAS KEMBALI</th>
                  <th>STATUS</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 2).map((t, i) => (
                  <tr key={t.id}>
                    <td>
                      <strong>
                        {role === "Administrator"
                          ? t.borrower
                          : `${t.borrower.split(" ")[0]} ${t.borrower.split(" ")[1][0]}.`}
                      </strong>
                      <small>
                        {role === "Administrator" ? t.nim : "Data terbatas"}
                      </small>
                    </td>
                    <td>
                      <strong>{t.item}</strong>
                      <small>{t.code}</small>
                    </td>
                    <td>
                      {t.due}
                      <small>{i === 0 ? "5 hari lalu" : "2 hari lagi"}</small>
                    </td>
                    <td>
                      <Badge status={t.status} />
                    </td>
                    <td>
                      <button className="row-action" onClick={onReturn}>
                        {i === 0 ? "Proses" : "Detail"}{" "}
                        <Icon name="chevron" size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <aside className="panel quick-panel">
          <div className="panel-head">
            <div>
              <h2>Aksi cepat</h2>
              <p>Kelola aktivitas utama.</p>
            </div>
          </div>
          <button onClick={onBorrow}>
            <span className="quick-icon">
              <Icon name="plus" />
            </span>
            <span>
              <strong>Catat peminjaman</strong>
              <small>Buat transaksi baru</small>
            </span>
            <Icon name="arrow" />
          </button>
          <button onClick={onReturn}>
            <span className="quick-icon">
              <Icon name="return" />
            </span>
            <span>
              <strong>Verifikasi kembali</strong>
              <small>Periksa kondisi barang</small>
            </span>
            <Icon name="arrow" />
          </button>
          <button onClick={() => onPage("inventory")}>
            <span className="quick-icon">
              <Icon name="box" />
            </span>
            <span>
              <strong>Cari inventaris</strong>
              <small>Cek status dan lokasi</small>
            </span>
            <Icon name="arrow" />
          </button>
        </aside>
      </div>
    </>
  )
}

function Inventory({
  rows,
  query,
  onBorrow,
}: {
  rows: typeof inventory
  query: string
  onBorrow: () => void
}) {
  return (
    <>
      <PageTitle
        eyebrow="MANAJEMEN ASET"
        title="Data Inventaris"
        subtitle="Pantau ketersediaan, kondisi, dan lokasi seluruh barang."
        actions={<Button icon="plus">Tambah Inventaris</Button>}
      />
      <div className="panel">
          <div className="toolbar">
            <div className="result-count">
              <strong>{rows.length || 0} barang</strong>
              <span>
                {query
                  ? `Hasil pencarian “${query}”`
                  : "Diperbarui 5 menit lalu"}
              </span>
            </div>
            <div>
              <select aria-label="Filter status">
                <option>Semua status</option>
                <option>Tersedia</option>
                <option>Dipinjam</option>
                <option>Terlambat</option>
                <option>Rusak</option>
                <option>Hilang</option>
              </select>
              <Button variant="secondary">Ekspor</Button>
            </div>
          </div>
          {rows.length ? (
            <div className="table-wrap">
              <table>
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
                  {rows.map((r) => (
                    <tr key={r.code}>
                      <td>
                        <strong className="code">{r.code}</strong>
                      </td>
                      <td>
                        <strong>{r.name}</strong>
                      </td>
                      <td>{r.category}</td>
                      <td>{r.location}</td>
                      <td>
                        <Badge status={r.status} />
                      </td>
                      <td>
                        {r.status === "Tersedia" ? (
                          <button className="row-action" onClick={onBorrow}>
                            Pinjamkan <Icon name="chevron" size={15} />
                          </button>
                        ) : (
                          <button className="row-action">
                            Lihat detail <Icon name="chevron" size={15} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty">
              <div>
                <Icon name="search" size={28} />
              </div>
              <h2>Barang tidak ditemukan</h2>
              <p>
                Coba gunakan kode atau kata kunci lain, lalu periksa kembali
                filter.
              </p>
              <Button variant="secondary" onClick={() => location.reload()}>
                Atur Ulang Pencarian
              </Button>
            </div>
          )}
        </div>
    </>
  )
}

function Transactions({
  onReturn,
  role,
  requests,
  onUpdate,
}: {
  onReturn: () => void
  role: string
  requests: AdminRequest[]
  onUpdate: (id: string, status: string, note?: string) => void
}) {
  const [tab, setTab] = useState<"active" | "verify" | "history">("active")
  const [selected, setSelected] = useState<AdminRequest | null>(null)
  const verify = requests.filter((request) =>
    ["Menunggu Persetujuan", "Menunggu Verifikasi Pengembalian"].includes(
      request.status,
    ),
  )
  const active = requests.filter((request) =>
    ["Menunggu Penyerahan", "Sedang Dipinjam", "Terlambat"].includes(
      request.status,
    ),
  )
  const history = requests.filter((request) =>
    ["Selesai", "Ditolak"].includes(request.status),
  )
  const visible =
    tab === "verify" ? verify : tab === "history" ? history : active
  return (
    <>
      <PageTitle
        eyebrow="SIRKULASI BARANG"
        title="Peminjaman & Pengembalian"
        subtitle="Kelola transaksi aktif dan riwayat penggunaan inventaris."
        actions={<Button icon="plus">Peminjaman Baru</Button>}
      />
      <div className="tabs">
        <button
          className={tab === "active" ? "active" : ""}
          onClick={() => setTab("active")}
        >
          Transaksi Aktif <span>{active.length + 3}</span>
        </button>
        <button
          className={tab === "history" ? "active" : ""}
          onClick={() => setTab("history")}
        >
          Riwayat <span>{history.length}</span>
        </button>
        <button
          className={tab === "verify" ? "active" : ""}
          onClick={() => setTab("verify")}
        >
          Menunggu Verifikasi <span>{verify.length}</span>
        </button>
      </div>
      {visible.length > 0 && (
        <div className="panel admin-requests">
          <div className="panel-head">
            <div>
              <h2>
                {tab === "verify"
                  ? "Antrean Verifikasi"
                  : tab === "history"
                    ? "Riwayat Proses"
                    : "Transaksi Peminjam Aktif"}
              </h2>
              <p>
                Data ditampilkan utuh sesuai informasi yang dikirim peminjam.
              </p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>PEMINJAM</th>
                  <th>BARANG</th>
                  <th>PERIODE</th>
                  <th>STATUS PROSES</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((request) => (
                  <tr key={request.id}>
                    <td>
                      <strong>{request.borrower}</strong>
                      <small>
                        {request.identity} · {request.id}
                      </small>
                    </td>
                    <td>
                      <strong>{request.item}</strong>
                      <small>{request.code}</small>
                    </td>
                    <td>
                      {request.start}
                      <small>s.d. {request.due}</small>
                    </td>
                    <td>
                      <span className="badge badge-dipinjam">
                        <i />
                        {request.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="row-action"
                        onClick={() => setSelected(request)}
                      >
                        Cek Detail <Icon name="chevron" size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {visible.length === 0 && (
        <div className="panel empty">
          <Icon name="check" size={28} />
          <h2>Tidak ada data pada tab ini</h2>
          <p>Transaksi akan muncul otomatis sesuai tahap prosesnya.</p>
        </div>
      )}
      {tab === "active" && <div className="panel">
        <div className="toolbar">
          <div className="result-count">
            <strong>3 transaksi aktif</strong>
            <span>Diurutkan berdasarkan urgensi</span>
          </div>
          <select aria-label="Filter transaksi">
            <option>Semua status</option>
            <option>Terlambat</option>
            <option>Dipinjam</option>
          </select>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID TRANSAKSI</th>
                <th>PEMINJAM</th>
                <th>BARANG</th>
                <th>PERIODE</th>
                <th>STATUS</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td>
                    <strong className="code">{t.id}</strong>
                  </td>
                  <td>
                    <strong>
                      {role === "Administrator"
                        ? t.borrower
                        : `${t.borrower.split(" ")[0]} ${t.borrower.split(" ")[1][0]}.`}
                    </strong>
                    <small>
                      {role === "Administrator"
                        ? t.nim
                        : "Data pribadi dibatasi"}
                    </small>
                  </td>
                  <td>
                    <strong>{t.item}</strong>
                    <small>{t.code}</small>
                  </td>
                  <td>
                    {t.start}
                    <small>s.d. {t.due}</small>
                  </td>
                  <td>
                    <Badge status={t.status} />
                  </td>
                  <td>
                    {t.status !== "Tersedia" ? (
                      <button className="row-action" onClick={onReturn}>
                        Proses kembali <Icon name="chevron" size={15} />
                      </button>
                    ) : (
                      <button className="row-action">
                        Lihat bukti <Icon name="chevron" size={15} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>}
      {selected && (
        <Modal
          title={
            selected.status === "Menunggu Verifikasi Pengembalian"
              ? "Verifikasi Pengembalian"
              : "Detail Pengajuan Peminjaman"
          }
          subtitle={`${selected.id} · data asli dari peminjam`}
          onClose={() => setSelected(null)}
        >
          <div className="student-modal-body admin-detail">
            <dl className="detail-list">
              <div>
                <dt>Nama peminjam</dt>
                <dd>{selected.borrower}</dd>
              </div>
              <div>
                <dt>NIM/NIP</dt>
                <dd>{selected.identity}</dd>
              </div>
              <div>
                <dt>Barang</dt>
                <dd>
                  {selected.item} · {selected.code}
                </dd>
              </div>
              <div>
                <dt>Periode</dt>
                <dd>
                  {selected.start} – {selected.due}
                </dd>
              </div>
              <div>
                <dt>Keperluan</dt>
                <dd>{selected.purpose}</dd>
              </div>
              <div>
                <dt>Status proses</dt>
                <dd>{selected.status}</dd>
              </div>
              {selected.returnCondition && (
                <div>
                  <dt>Kondisi pengembalian</dt>
                  <dd>{selected.returnCondition}</dd>
                </div>
              )}
              {selected.returnNote && (
                <div>
                  <dt>Keterangan pengembalian</dt>
                  <dd>{selected.returnNote}</dd>
                </div>
              )}
            </dl>
            <div className="evidence-grid">
              <div>
                <strong>Foto saat pengajuan</strong>
                {selected.photoUrl ? (
                  <img
                    src={selected.photoUrl}
                    alt={`Foto ${selected.item} saat diajukan`}
                  />
                ) : (
                  <div className="photo-placeholder">
                    <Icon name="box" />
                    <span>{selected.photoName || "Tidak ada foto"}</span>
                  </div>
                )}
              </div>
              {selected.returnPhotoName && (
                <div>
                  <strong>Foto saat dikembalikan</strong>
                  {selected.returnPhotoUrl ? (
                    <img
                      src={selected.returnPhotoUrl}
                      alt={`Foto ${selected.item} saat dikembalikan`}
                    />
                  ) : (
                    <div className="photo-placeholder">
                      <Icon name="return" />
                      <span>{selected.returnPhotoName}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="modal-actions">
              {selected.status === "Menunggu Persetujuan" && (
                <>
                  <Button
                    variant="danger"
                    onClick={() => {
                      onUpdate(
                        selected.id,
                        "Ditolak",
                        "Pengajuan ditolak admin.",
                      )
                      setSelected(null)
                    }}
                  >
                    Tolak
                  </Button>
                  <Button
                    icon="check"
                    onClick={() => {
                      onUpdate(
                        selected.id,
                        "Menunggu Penyerahan",
                        "Pengajuan disetujui admin.",
                      )
                      setSelected(null)
                    }}
                  >
                    Terima Pengajuan
                  </Button>
                </>
              )}
              {selected.status === "Menunggu Penyerahan" && (
                <Button
                  icon="check"
                  onClick={() => {
                    onUpdate(
                      selected.id,
                      "Sedang Dipinjam",
                      "Barang telah diserahkan dan peminjaman dicatat.",
                    )
                    setSelected(null)
                  }}
                >
                  Catat Penyerahan Barang
                </Button>
              )}
              {selected.status === "Menunggu Verifikasi Pengembalian" && (
                <>
                  <Button
                    variant="danger"
                    onClick={() => {
                      onUpdate(
                        selected.id,
                        "Sedang Dipinjam",
                        "Pengembalian perlu diperbaiki.",
                      )
                      setSelected(null)
                    }}
                  >
                    Tolak Pengembalian
                  </Button>
                  <Button
                    icon="check"
                    onClick={() => {
                      onUpdate(
                        selected.id,
                        "Selesai",
                        "Pengembalian diverifikasi admin.",
                      )
                      setSelected(null)
                    }}
                  >
                    Terima Pengembalian
                  </Button>
                </>
              )}
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
