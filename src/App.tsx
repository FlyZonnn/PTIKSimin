import { FormEvent, ReactNode, useEffect, useRef, useState } from "react"
import { useDemo } from "./DemoContext"
import { SearchField } from "./PrototypeUI"
import InventoryManager from "./InventoryManager"
import AppNavigation, { usePageScroll, type NavigationItem } from "./AppNavigation"
import FeatureSearch from "./FeatureSearch"
import ImportPage from "./ImportPage"
import AdminProfile from "./AdminProfile"
import { ProfileTrigger } from "./AccountProfile"
import LogoutDialog from "./LogoutDialog"
import Pagination, { usePagination } from "./Pagination"
import ProcessHistory from "./ProcessHistory"
import NotificationCenter, { type LoanNotice } from "./NotificationCenter"
import { campusDate, type LoanStatus, type ProcessEvent } from "./loanTimeline"
import HelpCenter from "./HelpCenter"

type Page = "dashboard" | "inventory" | "transactions" | "users" | "reports" | "import" | "profile" | "help"
type TransactionTab = "active" | "verify" | "history"
export type Status = "Tersedia" | "Dipinjam" | "Terlambat" | "Rusak" | "Hilang" | "Dipesan"
export type IconName = "grid" | "box" | "swap" | "report" | "search" | "bell" | "plus" | "arrow" | "check" | "close" | "return" | "chevron" | "camera" | "qr" | "upload" | "download" | "print" | "user" | "users" | "logout" | "more" | "home" | "history" | "list"
export type AdminRequest = {
  id: string
  borrower: string
  identity: string
  item: string
  code: string
  start: string
  due: string
  purpose: string
  status: LoanStatus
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
    list: <path d="M5 6h.01M5 12h.01M5 18h.01M9 6h10M9 12h10M9 18h10" />,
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
  readNotices,
  onReadNotices,
}: {
  onLogout: () => void
  pendingRequests?: AdminRequest[]
  onUpdateRequest?: (id: string, status: LoanStatus, note?: string) => void
  onCreateRequest?: (
    borrower: string,
    code: string,
    due: string,
    purpose: string,
  ) => void
  readNotices: ReadonlySet<string>
  onReadNotices: (ids: string[]) => void
}) {
  const { items: inventory, adminAccount, users, imported } = useDemo()
  const [page, setPage] = useState<Page>("dashboard")
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [transactionTab, setTransactionTab] = useState<TransactionTab>("active")
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)
  const [userSearch, setUserSearch] = useState("")
  const [modal, setModal] = useState<"borrow" | null>(null)
  const [borrowCode, setBorrowCode] = useState("")
  const [toast, setToast] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const role = "Administrator"
  const userQuery = userSearch.trim().toLowerCase()
  const matchingUsers =
    page === "users"
      ? users.filter((user) =>
          `${user.name} ${user.email} ${user.nim}`.toLowerCase().includes(userQuery),
        )
      : []
  const usersPage = usePagination(matchingUsers, userQuery)
  usePageScroll(page)

  const navigate = (next: Page, tab: TransactionTab = "active") => {
    setTransactionTab(tab)
    setSelectedRequestId(null)
    setPage(next)
    setUserSearch("")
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
    if (due < campusDate()) {
      setToast("Gagal: pilih tanggal pengembalian hari ini atau setelahnya.")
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
  const navigationEntries: NavigationItem[] = [
    { key: "dashboard", label: "Dasbor", icon: "home", keywords: "dashboard beranda" },
    { key: "inventory", label: "Data Inventaris", icon: "box", keywords: "katalog cari barang stok aset" },
    {
      key: "transactions",
      label: "Peminjaman & Pengembalian",
      icon: "swap",
      keywords: "transaksi aktif pinjam kembali",
      count: pendingRequests.filter((request) =>
        [
          "Menunggu Persetujuan",
          "Menunggu Verifikasi Pengembalian",
        ].includes(request.status),
      ).length,
    },
    { key: "import", label: "Import Excel", icon: "upload", keywords: "impor unggah spreadsheet template" },
    { key: "reports", label: "Laporan", icon: "report", keywords: "laporan inventaris" },
    { key: "users", label: "Data Pengguna", icon: "users", keywords: "akun daftar peminjam pengguna" },
    { key: "help", label: "Bantuan", icon: "list", keywords: "panduan petunjuk penggunaan FAQ" },
    { key: "profile", label: "Profil Saya", icon: "user", account: true, keywords: "pengaturan profil admin" },
  ]
  const featureEntries: NavigationItem[] = [
    ...navigationEntries,
    { key: "verify", label: "Antrean Verifikasi", icon: "check", keywords: "menunggu verifikasi persetujuan peminjaman pengembalian" },
    { key: "transaction-history", label: "Riwayat Transaksi", icon: "history", keywords: "riwayat peminjaman pengembalian" },
  ]
  const adminNotices = pendingRequests.flatMap<LoanNotice>((request) => {
    const messages = {
      "Menunggu Persetujuan": "Pengajuan perlu ditinjau",
      "Menunggu Penyerahan": "Barang menunggu penyerahan",
      "Menunggu Verifikasi Pengembalian": "Pengembalian perlu diverifikasi",
      Terlambat: "Peminjaman terlambat",
    } as const
    if (!(request.status in messages)) return []
    return [{
      id: `admin:${request.id}:${request.status}:${request.history?.length ?? 0}`,
      loanId: request.id,
      title: messages[request.status as keyof typeof messages],
      description: `${request.item} · ${request.borrower}`,
      icon: request.status === "Menunggu Verifikasi Pengembalian" || request.status === "Terlambat" ? "return" : "box",
      time: request.status === "Terlambat" ? undefined : request.history?.at(-1)?.time,
    }]
  }).sort((a, b) => (b.time || "").localeCompare(a.time || ""))

  return (
    <>
      <div className="app">
        <AppNavigation
          role="Admin"
          active={page}
          primaryKeys={["dashboard", "inventory", "transactions", "import"]}
          entries={navigationEntries}
          onNavigate={(key) => navigate(key as Page)}
          onLogout={() => setLogoutOpen(true)}
        />

        <main id="main-content" tabIndex={-1} aria-label="Konten utama Admin">
          <header className="topbar">
            <FeatureSearch
              entries={featureEntries}
              onOpen={(key) => {
                if (key === "verify") navigate("transactions", "verify")
                else if (key === "transaction-history") navigate("transactions", "history")
                else navigate(key as Page)
              }}
            />
            <NotificationCenter
              items={adminNotices}
              read={readNotices}
              onRead={onReadNotices}
              onOpen={(id) => {
                const request = pendingRequests.find((entry) => entry.id === id)
                if (!request) return
                const requiresReview = request.status === "Menunggu Persetujuan" || request.status === "Menunggu Verifikasi Pengembalian"
                navigate("transactions", requiresReview ? "verify" : "active")
                setSelectedRequestId(id)
              }}
            />
            <ProfileTrigger
              name={adminAccount.name}
              detail={role}
              onClick={() => navigate("profile")}
            />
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
                tab={transactionTab}
                selectedId={selectedRequestId}
                onSelect={setSelectedRequestId}
                onTabChange={setTransactionTab}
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
            {page === "help" && (
              <HelpCenter role="Admin" onOpen={(target) => {
                if (target === "verify") navigate("transactions", "verify")
                else navigate(target)
              }} />
            )}
            {page === "profile" && (
              <AdminProfile
                role={role}
                onLogout={() => setLogoutOpen(true)}
                notify={setToast}
              />
            )}
            {page === "users" && (
              <>
                <PageTitle
                  eyebrow="ADMINISTRASI AKUN"
                  title="Data Pengguna"
                  subtitle="Profil peminjam terhubung langsung dengan identitas pengajuan."
                  actions={
                    <Button icon="upload" onClick={() => navigate("import")}>
                      Impor Data Pengguna
                    </Button>
                  }
                />
                <section className="panel user-directory">
                  <div className="toolbar">
                    <div className="result-count">
                      <strong>{users.length} pengguna terdaftar</strong>
                      <span>
                        {imported
                          ? "Data pengguna hasil impor tersedia"
                          : "Data pengguna aktif tersedia"}
                      </span>
                    </div>
                    <SearchField
                      label="Cari pengguna"
                      placeholder="Cari nama, email, atau NIM/NIP…"
                      value={userSearch}
                      onChange={setUserSearch}
                    />
                  </div>
                  <div className="user-directory-grid" {...usersPage.listProps}>
                    {usersPage.items.map((user) => (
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
                  {matchingUsers.length === 0 && (
                    <div className="empty">
                      <Icon name="search" size={28} />
                      <h2>Belum menemukan pengguna yang dicari</h2>
                      <p>Periksa nama, email, atau NIM/NIP yang dimasukkan.</p>
                      <Button variant="secondary" onClick={() => setUserSearch("")}>
                        Tampilkan Semua Pengguna
                      </Button>
                    </div>
                  )}
                  <Pagination
                    controls={usersPage.controls}
                    label="data pengguna"
                    unit="pengguna"
                  />
                </section>
              </>
            )}
            {page === "reports" && (
              <>
                <PageTitle
                  eyebrow="PELAPORAN"
                  title="Laporan Inventaris"
                  subtitle="Ringkasan data terkini dari katalog dan transaksi."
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
                      "Laporan inventaris berhasil disiapkan.",
                    )
                  }
                >
                  Siapkan Laporan Inventaris
                </Button>
              </>
            )}
          </div>
          <footer className="app-footer">PTIK UNIMA</footer>
        </main>

        {logoutOpen && (
          <LogoutDialog
            name={adminAccount.name}
            email={adminAccount.email}
            compact
            onCancel={() => setLogoutOpen(false)}
            onConfirm={() => {
              setLogoutOpen(false)
              onLogout()
            }}
          />
        )}
        {modal === "borrow" && (
          <Modal
            title="Catat Peminjaman Baru"
            subtitle="Lengkapi identitas peminjam, barang, dan batas pengembalian."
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
                  <input name="due" type="date" min={campusDate()} />
                </label>
                <label className="wide">
                  Keperluan
                  <textarea
                    name="purpose"
                    placeholder="Misalnya: Dokumentasi kegiatan seminar"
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
                  Catat Peminjaman Sekarang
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
                  : "Berhasil"}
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
  tab,
  selectedId,
  onSelect,
  onTabChange,
  onBorrow,
  requests,
  onUpdate,
}: {
  tab: TransactionTab
  selectedId: string | null
  onSelect: (id: string | null) => void
  onTabChange: (tab: TransactionTab) => void
  onBorrow: () => void
  requests: AdminRequest[]
  onUpdate: (id: string, status: LoanStatus, note?: string) => void
}) {
  const selected = requests.find((request) => request.id === selectedId)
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
  const requestsPage = usePagination(visible, tab)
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
          onClick={() => onTabChange("active")}
        >
          Transaksi Aktif <span>{active.length}</span>
        </button>
        <button
          className={tab === "history" ? "active" : ""}
          onClick={() => onTabChange("history")}
        >
          Riwayat <span>{history.length}</span>
        </button>
        <button
          className={tab === "verify" ? "active" : ""}
          onClick={() => onTabChange("verify")}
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
          <div className="table-wrap" {...requestsPage.listProps}>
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
                {requestsPage.items.map((request) => (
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
                        onClick={() => onSelect(request.id)}
                      >
                        Tinjau Transaksi <Icon name="chevron" size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            controls={requestsPage.controls}
            label="transaksi Admin"
            unit="transaksi"
          />
        </div>
      )}
      {visible.length === 0 && (
        <div className="panel empty">
          <Icon name="check" size={28} />
          <h2>Belum ada transaksi pada tahap ini</h2>
          <p>Transaksi akan muncul ketika proses peminjaman diperbarui.</p>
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
          onClose={() => onSelect(null)}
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
            <ProcessHistory key={selected.id} status={selected.status} events={selected.history} />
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
                      onSelect(null)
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
                      onSelect(null)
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
                    onSelect(null)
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
                      onSelect(null)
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
                      onSelect(null)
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
