import { FormEvent, ReactNode, useEffect, useRef, useState } from "react"
import { useDemo } from "./DemoContext"
import { AppIdentity, SearchField } from "./PrototypeUI"
import InventoryManager from "./InventoryManager"
import AppNavigation, { usePageScroll } from "./AppNavigation"
import ImportPage from "./ImportPage"
import AdminProfile from "./AdminProfile"

type Page = "dashboard" | "inventory" | "transactions" | "users" | "reports" | "import" | "profile"
export type Status = "Tersedia" | "Dipinjam" | "Terlambat" | "Rusak" | "Hilang" | "Dipesan"
export type IconName = "grid" | "box" | "swap" | "report" | "search" | "bell" | "plus" | "arrow" | "check" | "close" | "return" | "chevron" | "camera" | "qr" | "upload" | "download" | "print" | "user" | "users" | "logout" | "more" | "home" | "history"
export type ProcessEvent = {
  status: string
  note: string
  time: string
}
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
  history?: ProcessEvent[]
  additional?: string
}

export type InventoryItem = {
  code: string
  name: string
  category: string
  location: string
  status: Status
  brand?: string
  specification?: string
  quantity?: number
  condition?: string
  description?: string
  photoUrl?: string
}
const inventory: InventoryItem[] = [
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

type IconProps = {
  name: IconName
  size?: number
}
function Icon({ name, size = 18 }: IconProps) {
  const paths: Record<IconName, ReactNode> = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5v1" />
      </>
    ),
    logout: (
      <>
        <path d="M9 3H4v18h5M10 12h11m-4-4 4 4-4 4" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1.3" />
        <circle cx="12" cy="12" r="1.3" />
        <circle cx="19" cy="12" r="1.3" />
      </>
    ),
    home: (
      <>
        <path d="m3 10 9-7 9 7v11h-7v-7h-4v7H3z" />
      </>
    ),
    history: (
      <>
        <path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2" />
      </>
    ),
    camera: (
      <>
        <path d="M3 7h5l2-3h4l2 3h5v13H3z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
    qr: (
      <>
        <path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" />
        <path d="M7 7h3v3H7zM14 7h3v3h-3zM7 14h3v3H7zM14 14h3v3h-3z" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4" />
      </>
    ),
    print: (
      <>
        <path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6z" />
      </>
    ),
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
  const dialog = useRef<HTMLElement>(null)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const frame = requestAnimationFrame(() => dialog.current?.focus())
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        close.current()
        return
      }
      if (event.key !== "Tab" || !dialog.current) return
      const focusable = [
        ...dialog.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not([hidden]), select, textarea, [tabindex="0"]',
        ),
      ].filter((e) => e.offsetParent !== null)
      const first = focusable[0],
        last = focusable[focusable.length - 1]
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          document.activeElement === dialog.current)
      ) {
        event.preventDefault()
        last?.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          document.activeElement === dialog.current)
      ) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener("keydown", keydown)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("keydown", keydown)
      previous?.focus()
    }
  }, [])
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal"
        ref={dialog}
        tabIndex={-1}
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
  onCreateRequest,
}: {
  onLogout: () => void
  pendingRequests?: AdminRequest[]
  onUpdateRequest?: (id: string, status: string, note?: string) => void
  onCreateRequest?: (
    borrower: string,
    code: string,
    due: string,
    purpose: string,
  ) => void
}) {
  const { items: inventory, adminAccount, users, imported } = useDemo()
  const [page, setPage] = useState<Page>("dashboard")
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [transactionTab, setTransactionTab] =
    useState<"active" | "verify" | "history">("active")
  const [query, setQuery] = useState("")
  const [modal, setModal] = useState<"borrow" | null>(null)
  const [borrowCode, setBorrowCode] = useState("")
  const [toast, setToast] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [role, setRole] = useState("Administrator")
  usePageScroll(page)

  const navigate = (
    next: Page,
    tab: "active" | "verify" | "history" = "active",
  ) => {
    setTransactionTab(tab)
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
    const code = String(data.get("item"))
    const due = String(data.get("due"))
    if (due < "2025-06-18") {
      setToast("Gagal: tanggal pengembalian tidak valid.")
      return
    }
    if (
      !inventory.some(
        (item) => item.code === code && item.status === "Tersedia",
      )
    ) {
      setToast("Gagal: barang tidak tersedia.")
      return
    }
    onCreateRequest?.(
      String(data.get("borrower")),
      code,
      due,
      String(data.get("purpose") || "Kegiatan akademik"),
    )
    notify(
      "Pengajuan petugas dicatat. Lanjutkan persetujuan dan pencatatan penyerahan di halaman transaksi.",
    )
  }

  return (
    <>
      <AppIdentity />
      <div className="app">
        <AppNavigation
          role="Admin"
          active={page}
          primaryKeys={["dashboard", "inventory", "transactions", "import"]}
          entries={[
            { key: "dashboard", label: "Dasbor", icon: "home" },
            { key: "inventory", label: "Data Inventaris", icon: "box" },
            {
              key: "transactions",
              label: "Peminjaman & Pengembalian",
              icon: "swap",
              count: pendingRequests.filter((request) =>
                [
                  "Menunggu Persetujuan",
                  "Menunggu Verifikasi Pengembalian",
                ].includes(request.status),
              ).length,
            },
            { key: "import", label: "Import Excel", icon: "upload" },
            { key: "reports", label: "Laporan", icon: "report" },
            { key: "users", label: "Data Pengguna", icon: "users" },
            {
              key: "profile",
              label: "Profil Saya",
              icon: "user",
              account: true,
            },
          ]}
          onNavigate={(key) => navigate(key as Page)}
          onLogout={() => setLogoutOpen(true)}
          onHelp={() =>
            setToast(
              "Kelola barang, impor profil demo, verifikasi pengajuan, catat penyerahan, lalu verifikasi pengembalian.",
            )
          }
        />

        <main id="main-content" aria-label="Konten utama Admin">
          <header className="topbar">
            <div className="global-search search-field">
              <Icon name="search" />
              <input
                aria-label="Pencarian global"
                placeholder="Cari barang…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setPage("inventory")
                }}
              />
            </div>
            <button
              className="icon-btn notification"
              aria-label="Notifikasi"
              onClick={() => navigate("transactions")}
            >
              <Icon name="bell" />
              <i />
            </button>
            <button
              type="button"
              className="user account-trigger"
              aria-label="Buka Profil Saya"
              title="Profil Saya"
              onClick={() => navigate("profile")}
            >
              <span className="avatar">
                <Icon name="user" size={22} />
              </span>
              <span className="account-trigger-text">
                <strong>{adminAccount.name}</strong>
                <small>{role}</small>
              </span>
              <Icon name="chevron" size={16} />
            </button>
          </header>

          <div className="content">
            {page === "dashboard" && (
              <Dashboard
                onPage={navigate}
                onBorrow={() => {
                  setBorrowCode("")
                  setModal("borrow")
                }}
                onReturn={() => navigate("transactions", "verify")}
                requests={pendingRequests}
                role={role}
              />
            )}
            {page === "inventory" && (
              <InventoryManager
                query={query}
                onQuery={setQuery}
                requests={pendingRequests}
                notify={setToast}
                onBorrow={(code) => {
                  setBorrowCode(code)
                  setModal("borrow")
                }}
              />
            )}
            {page === "transactions" && (
              <Transactions
                key={transactionTab}
                initialTab={transactionTab}
                onBorrow={() => {
                  setBorrowCode("")
                  setModal("borrow")
                }}
                requests={pendingRequests}
                onUpdate={(id, status, note) => {
                  onUpdateRequest?.(id, status, note)
                  notify(`${id} berhasil diperbarui menjadi ${status}.`)
                }}
              />
            )}
            {page === "import" && <ImportPage />}
            {page === "profile" && (
              <AdminProfile
                role={role}
                onRoleChange={setRole}
                onLogout={() => setLogoutOpen(true)}
                notify={setToast}
              />
            )}
            {page === "users" && (
              <>
                <PageTitle
                  eyebrow="ADMINISTRASI AKUN"
                  title="Data Pengguna"
                  subtitle="Profil peminjam yang tersedia pada data demo, terhubung dengan identitas pengajuan."
                  actions={
                    <Button icon="upload" onClick={() => navigate("import")}>
                      Import Excel
                    </Button>
                  }
                />
                <section className="panel user-directory">
                  <div className="toolbar">
                    <div className="result-count">
                      <strong>{users.length} pengguna demo</strong>
                      <span>
                        {imported
                          ? "Profil hasil simulasi impor tersedia"
                          : "Profil awal prototipe tersedia"}
                      </span>
                    </div>
                    <SearchField
                      label="Cari pengguna"
                      placeholder="Cari nama, email, atau NIM/NIP…"
                      value={query}
                      onChange={setQuery}
                    />
                  </div>
                  <div className="user-directory-grid">
                    {users
                      .filter((user) =>
                        `${user.name} ${user.email} ${user.nim}`
                          .toLowerCase()
                          .includes(query.toLowerCase()),
                      )
                      .map((user) => (
                        <article key={user.email}>
                          <span className="directory-avatar">
                            <Icon name="user" size={26} />
                          </span>
                          <div>
                            <h2>{user.name}</h2>
                            <p>{user.email}</p>
                            <span>{user.nim}</span>
                            <span className="badge badge-dipinjam">
                              {user.kind}
                            </span>
                          </div>
                        </article>
                      ))}
                  </div>
                  {!users.some((user) =>
                    `${user.name} ${user.email} ${user.nim}`
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  ) && (
                    <div className="empty">
                      <Icon name="search" size={28} />
                      <h2>Pengguna tidak ditemukan</h2>
                      <p>Coba nama, email, atau identitas lainnya.</p>
                      <Button variant="secondary" onClick={() => setQuery("")}>
                        Atur Ulang Pencarian
                      </Button>
                    </div>
                  )}
                </section>
              </>
            )}
            {page === "reports" && (
              <>
                <PageTitle
                  eyebrow="PELAPORAN"
                  title="Laporan Inventaris"
                  subtitle="Ringkasan data demo yang sama dengan katalog dan transaksi."
                />
                <div className="report-cards">
                  <article className="panel">
                    <span>Unit inventaris</span>
                    <strong>{inventory.length}</strong>
                  </article>
                  <article className="panel">
                    <span>Pengajuan / transaksi</span>
                    <strong>{pendingRequests.length}</strong>
                  </article>
                  <article className="panel">
                    <span>Selesai</span>
                    <strong>
                      {
                        pendingRequests.filter((r) => r.status === "Selesai")
                          .length
                      }
                    </strong>
                  </article>
                </div>
                <Button
                  variant="secondary"
                  onClick={() =>
                    setToast(
                      "Simulasi laporan berhasil disiapkan dari data frontend.",
                    )
                  }
                >
                  Unduh Laporan Demo
                </Button>
              </>
            )}
          </div>
          <footer className="app-footer">PTIK UNIMA</footer>
        </main>

        {logoutOpen && (
          <Modal
            title="Keluar dari Sesi Admin?"
            subtitle="Konfirmasi akhir sesi · PTIK INVENTARIS"
            onClose={() => setLogoutOpen(false)}
          >
            <div className="student-modal-body">
              <div className="logout-illustration">
                <Icon name="logout" size={30} />
              </div>
              <p>
                Anda akan mengakhiri sesi admin{" "}
                <strong>{adminAccount.name}</strong> dan kembali ke halaman
                login. Data demo dalam memori tetap tersedia selama halaman
                tidak dimuat ulang.
              </p>
              <div className="modal-actions">
                <Button
                  variant="secondary"
                  onClick={() => setLogoutOpen(false)}
                >
                  Batal
                </Button>
                <Button
                  variant="danger"
                  icon="logout"
                  onClick={() => {
                    setLogoutOpen(false)
                    onLogout()
                  }}
                >
                  Keluar
                </Button>
              </div>
            </div>
          </Modal>
        )}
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
                  <select
                    name="item"
                    defaultValue={borrowCode}
                    aria-invalid={submitted}
                  >
                    <option value="" disabled>
                      Pilih barang yang tersedia
                    </option>
                    {inventory
                      .filter((item) => item.status === "Tersedia")
                      .map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.code} — {item.name}
                        </option>
                      ))}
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

        {toast && (
          <div className="toast" role="status">
            <span>
              <Icon name="check" />
            </span>
            <div>
              <strong>
                {toast.startsWith("Gagal")
                  ? "Periksa Kembali"
                  : "Simulasi Berhasil"}
              </strong>
              <p>{toast}</p>
            </div>
            <button aria-label="Tutup pesan" onClick={() => setToast("")}>
              <Icon name="close" size={16} />
            </button>
          </div>
        )}
      </div>
    </>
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
  requests,
}: {
  onPage: (p: Page) => void
  onBorrow: () => void
  onReturn: () => void
  role: string
  requests: AdminRequest[]
}) {
  const { items: inventory, adminAccount } = useDemo()
  return (
    <>
      <PageTitle
        eyebrow="RABU, 18 JUNI 2025"
        title={`Selamat datang, ${adminAccount.name.split(" ")[0]}`}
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
          [
            "Total Inventaris",
            String(inventory.length),
            "Unit dengan kode unik",
            "box",
            "navy",
          ],
          [
            "Tersedia",
            String(inventory.filter((i) => i.status === "Tersedia").length),
            "Siap diajukan",
            "check",
            "green",
          ],
          [
            "Sedang Dipinjam",
            String(
              requests.filter((r) =>
                ["Sedang Dipinjam", "Terlambat"].includes(r.status),
              ).length,
            ),
            "Sudah diserahkan",
            "swap",
            "blue",
          ],
          [
            "Perlu Tindakan",
            String(
              requests.filter((r) =>
                [
                  "Menunggu Persetujuan",
                  "Menunggu Verifikasi Pengembalian",
                  "Terlambat",
                ].includes(r.status),
              ).length,
            ),
            "Verifikasi dan tindak lanjut",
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
                {requests
                  .filter((r) => !["Selesai", "Ditolak"].includes(r.status))
                  .slice(0, 3)
                  .map((t) => (
                    <tr key={t.id}>
                      <td data-label="Peminjam">
                        <strong>
                          {role === "Administrator"
                            ? t.borrower
                            : `${t.borrower.split(" ")[0]} ${t.borrower.split(" ")[1][0]}.`}
                        </strong>
                        <small>
                          {role === "Administrator"
                            ? t.identity
                            : "Data terbatas"}
                        </small>
                      </td>
                      <td data-label="Barang">
                        <strong>{t.item}</strong>
                        <small>{t.code}</small>
                      </td>
                      <td data-label="Batas Kembali">
                        {t.due}
                        <small>
                          {t.status === "Terlambat"
                            ? "Lewat tenggat"
                            : "Periksa status proses"}
                        </small>
                      </td>
                      <td data-label="Status">
                        <span className="badge badge-dipinjam">{t.status}</span>
                      </td>
                      <td data-label="Aksi">
                        <button className="row-action" onClick={onReturn}>
                          Detail <Icon name="chevron" size={15} />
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

function Transactions({
  initialTab,
  onBorrow,
  requests,
  onUpdate,
}: {
  initialTab: "active" | "verify" | "history"
  onBorrow: () => void
  requests: AdminRequest[]
  onUpdate: (id: string, status: string, note?: string) => void
}) {
  const [tab, setTab] = useState<"active" | "verify" | "history">(initialTab)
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
        actions={
          <Button icon="plus" onClick={onBorrow}>
            Peminjaman Baru
          </Button>
        }
      />
      <div className="tabs">
        <button
          className={tab === "active" ? "active" : ""}
          onClick={() => setTab("active")}
        >
          Transaksi Aktif <span>{active.length}</span>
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
                    <td data-label="Peminjam">
                      <strong>{request.borrower}</strong>
                      <small>
                        {request.identity} · {request.id}
                      </small>
                    </td>
                    <td data-label="Barang">
                      <strong>{request.item}</strong>
                      <small>{request.code}</small>
                    </td>
                    <td data-label="Periode">
                      {request.start}
                      <small>s.d. {request.due}</small>
                    </td>
                    <td data-label="Status Proses">
                      <span className="badge badge-dipinjam">
                        <i />
                        {request.status}
                      </span>
                    </td>
                    <td data-label="Aksi">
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
            {selected.additional && (
              <div className="info-note">
                Catatan peminjam: {selected.additional}
              </div>
            )}
            <div className="process-history">
              <h3>Riwayat Proses</h3>
              {(selected.history || []).map((event, index) => (
                <article key={index}>
                  <span className="history-dot" />
                  <div>
                    <strong>{event.status}</strong>
                    <small>{event.time}</small>
                    <p>{event.note}</p>
                  </div>
                </article>
              ))}
            </div>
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
