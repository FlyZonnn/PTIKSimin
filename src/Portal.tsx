import { useEffect, useState, type FormEvent, type ComponentType } from "react"
import {
  Icon,
  Button,
  Badge,
  Modal,
  PageTitle,
  inventory,
  type AdminRequest,
  type ProcessEvent,
} from "./App"
import "./portal.css"
import { useDemo, demoUsers } from "./DemoContext"
import {
  AppIdentity,
  ItemOverview,
  PhotoUpload,
  SearchField,
  type Photo,
} from "./PrototypeUI"
import AppNavigation, { usePageScroll, type NavigationItem } from "./AppNavigation"
import FeatureSearch from "./FeatureSearch"
import LoanApplication, { type ApplicationData } from "./LoanApplication"
import AccountProfile, { ProfileTrigger } from "./AccountProfile"
import LogoutDialog from "./LogoutDialog"
import LoanStatusFilter from "./LoanStatusFilter"
import Pagination, { usePagination } from "./Pagination"
import ProcessHistory from "./ProcessHistory"
import PublicActivityCarousel, {
  type PublicActivity,
} from "./PublicActivityCarousel"

const borrowerNavigation: NavigationItem[] = [
  { key: "dashboard", label: "Dashboard", icon: "home", keywords: "dasbor beranda" },
  { key: "inventory", label: "Cari Inventaris", icon: "box", keywords: "katalog cari barang stok" },
  { key: "apply", label: "Ajukan Peminjaman", icon: "qr", keywords: "scan qr pindai label pengajuan baru" },
  { key: "loans", label: "Peminjaman Saya", icon: "swap", keywords: "transaksi status pengajuan pengembalian" },
  { key: "history", label: "Riwayat Peminjaman", icon: "history", keywords: "riwayat transaksi selesai ditolak" },
  { key: "profile", label: "Profil Saya", icon: "user", account: true, keywords: "akun pengaturan" },
]

function GoogleLogo() {
  return (
    <svg
      className="google-logo"
      viewBox="0 0 24 24"
      role="img"
      aria-label="Google"
    >
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.71-.06-1.4-.18-2.07H12v3.92h5.38a4.6 4.6 0 0 1-2 3.02v2.54h3.24c1.9-1.75 2.98-4.33 2.98-7.41Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.98-.9 6.63-2.36l-3.24-2.54c-.9.6-2.05.96-3.39.96-2.61 0-4.82-1.76-5.61-4.13H3.04v2.62A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.39 13.93A6.02 6.02 0 0 1 6.07 12c0-.67.11-1.32.32-1.93V7.45H3.04A10 10 0 0 0 2 12c0 1.61.38 3.14 1.04 4.55l3.35-2.62Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.94c1.47 0 2.79.5 3.82 1.5l2.88-2.88A9.64 9.64 0 0 0 12 2a10 10 0 0 0-8.96 5.45l3.35 2.62C7.18 7.7 9.39 5.94 12 5.94Z"
      />
    </svg>
  )
}

type Item = typeof inventory[number]
type Stage = "Menunggu Persetujuan" | "Menunggu Penyerahan" | "Sedang Dipinjam" | "Menunggu Verifikasi Pengembalian" | "Terlambat" | "Selesai" | "Ditolak"
type Loan = {
  id: string
  item: Item
  status: Stage
  submitted: string
  start: string
  due: string
  handover?: string
  returned?: string
  note: string
  borrower?: string
  identity?: string
  purpose?: string
  photoName?: string
  photoUrl?: string
  returnCondition?: string
  returnNote?: string
  returnPhotoName?: string
  returnPhotoUrl?: string
  history?: ProcessEvent[]
  additional?: string
}
const profile = demoUsers[0]
const nadiaOverdueLoan: Loan = {
  id: "TRX-2025-00812",
  item: inventory[1],
  status: "Terlambat",
  submitted: "2025-06-07",
  start: "2025-06-08",
  due: "2025-06-12",
  handover: "2025-06-08",
  borrower: "Nadia Putri",
  identity: "K3522051",
  purpose: "Dokumentasi kegiatan workshop mahasiswa PTIK.",
  note: "Batas pengembalian telah lewat. Segera kembalikan barang ke Ruang Peralatan.",
  photoName: "foto-sony-a6400-nadia.jpg",
}
const initialLoans: Loan[] = [
  nadiaOverdueLoan,
  {
    id: "TRX-2025-00845",
    item: inventory[0],
    status: "Sedang Dipinjam",
    submitted: "2025-06-15",
    start: "2025-06-16",
    due: "2025-06-20",
    handover: "2025-06-16",
    note: "Barang diserahkan lengkap dengan adaptor. Kembalikan ke Lab Multimedia.",
  },
  {
    id: "AJU-2025-00128",
    item: inventory[5],
    status: "Menunggu Persetujuan",
    submitted: "2025-06-18",
    start: "2025-06-21",
    due: "2025-06-23",
    note: "Pengajuan sedang ditinjau admin. Belum menjadi peminjaman aktif.",
  },
  {
    id: "TRX-2025-00792",
    item: inventory[2],
    status: "Selesai",
    submitted: "2025-06-02",
    start: "2025-06-03",
    due: "2025-06-05",
    handover: "2025-06-03",
    returned: "2025-06-05",
    note: "Dikembalikan dalam kondisi baik dan lengkap.",
  },
]
initialLoans.push(
  {
    id: "TRX-2025-00841",
    item: {
      code: "INV-CAM-001",
      name: "Kamera Canon EOS 200D",
      category: "Kamera",
      location: "Ruang Peralatan",
      status: "Dipinjam",
    },
    borrower: "Rizky Aditya",
    identity: "K3522068",
    status: "Sedang Dipinjam",
    submitted: "2025-06-15",
    start: "2025-06-16",
    due: "2025-06-22",
    handover: "2025-06-16",
    purpose: "Dokumentasi seminar kampus",
    note: "Barang telah diserahkan oleh petugas.",
  },
  {
    id: "TRX-2025-00837",
    item: {
      code: "INV-PRJ-001",
      name: "Proyektor Epson EB-E01",
      category: "Proyektor",
      location: "Ruang Dosen",
      status: "Terlambat",
    },
    borrower: "Dr. Maya Lestari",
    identity: "198705142019032",
    status: "Terlambat",
    submitted: "2025-06-10",
    start: "2025-06-11",
    due: "2025-06-16",
    handover: "2025-06-11",
    purpose: "Perkuliahan multimedia",
    note: "Batas pengembalian telah lewat.",
  },
)

const date = (value?: string) =>
  value
    ? new Date(value + "T12:00:00").toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Belum ditentukan"
function StageBadge({ status }: { status: Stage }) {
  const color =
    status === "Selesai"
      ? "tersedia"
      : status === "Ditolak" || status === "Terlambat"
        ? "terlambat"
        : status === "Menunggu Persetujuan"
          ? "rusak"
          : "dipinjam"
  return (
    <span className={`badge badge-${color}`}>
      <i />
      {status}
    </span>
  )
}

export default function Portal({
  Admin,
}: {
  Admin: ComponentType<{
    onLogout: () => void
    pendingRequests?: AdminRequest[]
    onUpdateRequest?: (id: string, status: string, note?: string) => void
    onCreateRequest?: (
      borrower: string,
      code: string,
      due: string,
      purpose: string,
    ) => void
  }>
}) {
  const {
    items: inventory,
    setItems,
    users,
    profile,
    setProfile,
    adminAccount,
  } = useDemo()
  const [campusLogin, setCampusLogin] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [notice, setNotice] = useState("")
  const [applicationItem, setApplicationItem] = useState<Item | null>(null)
  const [session, setSession] = useState<"Admin" | "Peminjam" | null>(null)
  const [role, setRole] = useState<"Admin" | "Peminjam">("Peminjam")
  const [visible, setVisible] = useState(false)
  const [loginError, setLoginError] = useState("")
  const [page, setPage] = useState("dashboard")
  const [inventoryQuery, setInventoryQuery] = useState("")
  const [category, setCategory] = useState("")
  const [status, setStatus] = useState("")
  const [tab, setTab] = useState("Semua")
  const [item, setItem] = useState<Item | null>(null)
  const [loans, setLoans] = useState<Loan[]>(() =>
    initialLoans.map((loan) => ({
      borrower: demoUsers[0].name,
      identity: demoUsers[0].nim,
      history: [{ status: loan.status, note: loan.note, time: loan.submitted }],
      ...loan,
    })),
  )
  const [detail, setDetail] = useState<Loan | null>(null)
  const [success, setSuccess] = useState<Loan | null>(null)
  const [formError, setFormError] = useState("")
  const [returning, setReturning] = useState<Loan | null>(null)
  const [returnCondition, setReturnCondition] = useState("Baik")
  const [returnNote, setReturnNote] = useState("")
  const [returnPhoto, setReturnPhoto] = useState<Photo | null>(null)

  useEffect(() => {
    setLoans((current) =>
      current.some((loan) => loan.id === nadiaOverdueLoan.id)
        ? current
        : [nadiaOverdueLoan, ...current],
    )
  }, [])
  const navigate = (target: string) => {
    setPage(target)
    setTab("Semua")
    setInventoryQuery("")
  }
  usePageScroll(page)
  const logout = () => {
    setLogoutOpen(false)
    setSession(null)
    navigate("dashboard")
    setLoginError("")
  }
  function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get("identity") || "")
      .trim()
      .toLowerCase()
    const user = users.find((candidate) => candidate.email === email)
    if (
      form.get("password") !== "ptik123" ||
      (role === "Admin" ? email !== adminAccount.email : !user)
    ) {
      setLoginError(
        "Email atau kata sandi salah. Silakan periksa kembali dan coba lagi.",
      )
      return
    }
    if (user && role === "Peminjam") setProfile(user)
    setLoginError("")
    setSession(role)
  }
  function apply(data: ApplicationData) {
    const loan: Loan = {
      id: `AJU-2025-${String(129 + loans.length).padStart(5, "0")}`,
      item: data.item,
      status: "Menunggu Persetujuan",
      submitted: "2025-06-18",
      start: data.start,
      due: data.due,
      purpose: data.purpose,
      additional: data.additional,
      borrower: profile.name,
      identity: profile.nim,
      note: `Keperluan: ${data.purpose}. ${
        data.additional ? `Catatan: ${data.additional}. ` : ""
      }Menunggu persetujuan admin.`,
      photoName: data.photo.name,
      photoUrl: data.photo.url,
      history: [
        {
          status: "Menunggu Persetujuan",
          note: "Pengajuan dikirim peminjam beserta dokumentasi foto.",
          time: "2025-06-18",
        },
      ],
    }
    setLoans((current) => [loan, ...current])
    setItems((current) =>
      current.map((item) =>
        item.code === loan.item.code ? { ...item, status: "Dipesan" } : item,
      ),
    )
    setSuccess(loan)
    setApplicationItem(null)
    navigate("loans")
  }
  function submitReturn(e: FormEvent) {
    e.preventDefault()
    if (!returning || !returnNote.trim() || !returnPhoto) {
      setFormError("Pilih kondisi, isi keterangan, dan unggah foto barang.")
      return
    }
    setLoans((current) =>
      current.map((loan) =>
        loan.id === returning.id
          ? {
              ...loan,
              status: "Menunggu Verifikasi Pengembalian",
              returnCondition,
              returnNote,
              returnPhotoName: returnPhoto.name,
              returnPhotoUrl: returnPhoto.url,
              history: [
                ...(loan.history || []),
                {
                  status: "Menunggu Verifikasi Pengembalian",
                  note: returnNote,
                  time: "2025-06-18",
                },
              ],
              note: "Pengembalian telah diajukan dan menunggu verifikasi admin.",
            }
          : loan,
      ),
    )
    setNotice(
      "Pengajuan pengembalian berhasil dikirim. Tunggu verifikasi kondisi dan foto oleh Admin.",
    )
    setReturning(null)
    setDetail(null)
    setReturnPhoto(null)
    setReturnNote("")
    setFormError("")
    navigate("loans")
  }

  const myLoans = loans.filter((loan) => loan.identity === profile.nim)
  const search = inventoryQuery.trim().toLowerCase()
  const isInventoryPage = page === "inventory"
  const rows =
    session !== "Peminjam"
      ? []
      : isInventoryPage
        ? inventory.filter(
            (i) =>
              `${i.name} ${i.code}`.toLowerCase().includes(search) &&
              (!category || i.category === category) &&
              (!status || i.status === status),
          )
        : page === "dashboard" ? inventory : []
  const isLoanPage = session === "Peminjam" && (page === "loans" || page === "history")
  const pageLoans = !isLoanPage
    ? []
    : page === "history"
      ? myLoans.filter((loan) => loan.status === "Selesai" || loan.status === "Ditolak")
      : myLoans
  const activeLoans =
    tab === "Semua" ? pageLoans : pageLoans.filter((loan) => loan.status === tab)
  const inventoryPage = usePagination(
    rows,
    isInventoryPage ? JSON.stringify([page, search, category, status]) : page,
  )
  const loansPage = usePagination(activeLoans, `${page}:${tab}`)
  const publicBorrowingActivity = loans
    .filter((loan) =>
      [
        "Sedang Dipinjam",
        "Terlambat",
        "Menunggu Verifikasi Pengembalian",
      ].includes(loan.status),
    )
    .sort((a, b) => a.due.localeCompare(b.due))
    .filter(
      (loan, index, list) =>
        list.findIndex((candidate) => candidate.identity === loan.identity) ===
        index,
    )
    .map<PublicActivity>((loan) => ({
      borrower: loan.borrower || demoUsers[0].name,
      identity: loan.identity || demoUsers[0].nim,
      item: loan.item.name,
      code: loan.item.code,
      due: date(loan.due),
      status:
        loan.status === "Terlambat" || loan.due < "2025-06-18"
          ? "Terlambat"
          : "Dipinjam",
    }))

  if (!session)
    return (
      <>
        <AppIdentity showLogo={role !== "Admin"} />
        <div className="portal login-page">
          <section className="login-story">
            <div>
              <span className="login-eyebrow">SISTEM INVENTARIS BARANG</span>
              <h1>
                Inventaris terkelola.
                <br />
                Aktivitas lebih terarah.
              </h1>
              <p>
                Temukan peralatan, ajukan peminjaman, dan pantau aktivitas Anda
                dalam satu tempat.
              </p>
              <div className="login-feature">
                <Icon name="box" />
                <span>Inventaris terpusat</span>
              </div>
              <div className="login-feature">
                <Icon name="swap" />
                <span>Pengajuan lebih terarah</span>
              </div>
              <div className="login-feature">
                <Icon name="check" />
                <span>Status transaksi transparan</span>
              </div>
            </div>
            <PublicActivityCarousel entries={publicBorrowingActivity} />
          </section>
          <section className="login-main">
            <div className="login-card">
              <span className="section-eyebrow">AKSES PTIK INVENTARIS</span>
              <h2>
                {role === "Admin"
                  ? "Siap mengelola inventaris?"
                  : "Siap meminjam perlengkapan?"}
              </h2>
              <p>
                {role === "Admin"
                  ? "Masuk untuk mengelola aset, pengguna, dan persetujuan peminjaman."
                  : "Masuk untuk mencari barang, mengajukan peminjaman, dan memantau statusnya."}
              </p>
              <form onSubmit={login} className="form-grid">
                <fieldset className="wide role-picker">
                  <legend>Pilih jenis akses</legend>
                  {(["Peminjam", "Admin"] as const).map((r) => (
                    <button
                      type="button"
                      key={r}
                      className={role === r ? "selected" : ""}
                      onClick={() => {
                        setRole(r)
                        setLoginError("")
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </fieldset>
                <label className="wide">
                  Email <span>*</span>
                  <input
                    name="identity"
                    type="email"
                    required
                    placeholder={
                      role === "Peminjam"
                        ? "nama@unima.ac.id"
                        : "admin@unima.ac.id"
                    }
                    autoComplete="username"
                    aria-invalid={!!loginError}
                  />
                </label>
                <label className="wide">
                  Kata sandi <span>*</span>
                  <div className="password-field">
                    <input
                      name="password"
                      required
                      type={visible ? "text" : "password"}
                      placeholder="Masukkan kata sandi"
                      autoComplete="current-password"
                      aria-invalid={!!loginError}
                    />
                    <button
                      type="button"
                      aria-pressed={visible}
                      onClick={() => setVisible(!visible)}
                    >
                      {visible ? "Sembunyikan" : "Tampilkan"}
                    </button>
                  </div>
                </label>
                {loginError && (
                  <p className="form-error wide" role="alert">
                    {loginError}
                  </p>
                )}
                <div className="wide">
                  <Button type="submit" icon="arrow">
                    {role === "Admin"
                      ? "Masuk ke Portal Admin"
                      : "Masuk ke Portal Peminjam"}
                  </Button>
                </div>
              </form>
              {role === "Peminjam" && (
                <div className="campus-signin">
                  <div className="login-divider">
                    <span>atau</span>
                  </div>
                  <button
                    type="button"
                    className="google-signin-button"
                    onClick={() => setCampusLogin(true)}
                  >
                    <GoogleLogo />
                    <span>Masuk dengan Google</span>
                  </button>
                  <p>
                    Gunakan akun Google UNIMA dengan alamat email{" "}
                    <strong>@unima.ac.id</strong>.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
        <footer className="app-footer">PTIK UNIMA</footer>
        {campusLogin && (
          <Modal
            title="Pilih Akun Google"
            subtitle="Gunakan akun UNIMA yang telah terdaftar"
            onClose={() => setCampusLogin(false)}
          >
            <div className="student-modal-body">
              <p>Pilih akun yang akan digunakan untuk masuk ke PTIK INVENTARIS.</p>
              <div className="campus-profiles">
                {users.map((user) => (
                  <button
                    key={user.email}
                    onClick={() => {
                      setProfile(user)
                      setSession("Peminjam")
                      setCampusLogin(false)
                      setLoginError("")
                    }}
                  >
                    <span className="avatar">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                    <span>
                      <strong>{user.name}</strong>
                      <small>{user.email}</small>
                      <small>
                        {user.kind} · {user.nim}
                      </small>
                    </span>
                    <Icon name="arrow" />
                  </button>
                ))}
              </div>
              <p className="info-note">
                Akun pengguna dikelola oleh Admin melalui menu Data Pengguna dan
                Import Excel.
              </p>
              <div className="modal-actions">
                <Button
                  variant="secondary"
                  onClick={() => setCampusLogin(false)}
                >
                  Batal
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </>
    )
  if (session === "Admin")
    return (
      <Admin
        onLogout={logout}
        pendingRequests={loans.map((loan) => ({
          id: loan.id,
          borrower: loan.borrower || profile.name,
          identity: loan.identity || profile.nim,
          item: loan.item.name,
          code: loan.item.code,
          start: date(loan.start),
          due: date(loan.due),
          purpose:
            loan.purpose ||
            loan.note.replace("Keperluan: ", "").split(". Menunggu")[0],
          status: loan.status,
          photoName: loan.photoName,
          photoUrl: loan.photoUrl,
          returnCondition: loan.returnCondition,
          returnNote: loan.returnNote,
          returnPhotoName: loan.returnPhotoName,
          returnPhotoUrl: loan.returnPhotoUrl,
          history: loan.history,
          additional: loan.additional,
        }))}
        onCreateRequest={(borrower, code, due, purpose) => {
          const selected = inventory.find((item) => item.code === code)
          if (!selected) return
          const loan: Loan = {
            id: `AJU-2025-${String(129 + loans.length).padStart(5, "0")}`,
            borrower,
            identity:
              users.find(
                (user) => user.name === borrower || user.nim === borrower,
              )?.nim || "PETUGAS-PTIK",
            item: selected,
            start: "2025-06-18",
            due,
            submitted: "2025-06-18",
            status: "Menunggu Persetujuan",
            purpose,
            note: "Dicatat oleh petugas; menunggu persetujuan dan penyerahan.",
            history: [
              {
                status: "Menunggu Persetujuan",
                note: "Dicatat petugas.",
                time: "2025-06-18",
              },
            ],
          }
          setLoans((current) => [loan, ...current])
          setItems((current) =>
            current.map((item) =>
              item.code === code ? { ...item, status: "Dipesan" } : item,
            ),
          )
        }}
        onUpdateRequest={(id, nextStatus, note) => {
          const target = loans.find((loan) => loan.id === id)
          if (!target) return
          const actualStatus =
            nextStatus === "Sedang Dipinjam" &&
            target.status === "Menunggu Verifikasi Pengembalian" &&
            target.due < "2025-06-18"
              ? "Terlambat"
              : nextStatus
          setLoans((current) =>
            current.map((loan) =>
              loan.id === id
                ? {
                    ...loan,
                    status: actualStatus as Stage,
                    note: note || loan.note,
                    handover:
                      nextStatus === "Sedang Dipinjam"
                        ? loan.handover || "2025-06-18"
                        : loan.handover,
                    returned:
                      nextStatus === "Selesai" ? "2025-06-18" : loan.returned,
                    history: [
                      ...(loan.history || []),
                      {
                        status: actualStatus,
                        note: note || "Diperbarui admin",
                        time: "2025-06-18",
                      },
                    ],
                  }
                : loan,
            ),
          )
          setItems((current) =>
            current.map((item) =>
              item.code !== target.item.code
                ? item
                : {
                    ...item,
                    status:
                      actualStatus === "Selesai"
                        ? target.returnCondition === "Baik" ||
                          !target.returnCondition
                          ? "Tersedia"
                          : "Rusak"
                        : actualStatus === "Ditolak"
                          ? "Tersedia"
                          : actualStatus === "Terlambat"
                            ? "Terlambat"
                            : actualStatus === "Sedang Dipinjam"
                              ? "Dipinjam"
                              : "Dipesan",
                    condition:
                      actualStatus === "Selesai"
                        ? target.returnCondition || item.condition
                        : item.condition,
                  },
            ),
          )
        }}
      />
    )

  const openApply = () => {
    setApplicationItem(item)
    setItem(null)
    navigate("apply")
  }
  const startApplication = () => {
    setApplicationItem(null)
    navigate("apply")
    setFormError("")
  }
  const inventoryTable = (
    <section className="panel">
      <div className="toolbar">
        <div className="result-count">
          <strong>Inventaris PTIK</strong>
          <span>{rows.length} barang ditemukan · status terkini</span>
        </div>
        {isInventoryPage ? (
          <div className="student-filters">
            <SearchField
              label="Cari barang di Cari Inventaris"
              placeholder="Cari nama atau kode barang…"
              value={inventoryQuery}
              onChange={setInventoryQuery}
            />
            <select
              aria-label="Filter kategori"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Semua kategori</option>
              {[...new Set(inventory.map((i) => i.category))].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              aria-label="Filter ketersediaan"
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
          </div>
        ) : (
          <button className="link-btn" onClick={() => navigate("inventory")}>
            Buka Katalog <Icon name="arrow" size={14} />
          </button>
        )}
      </div>
      {rows.length ? (
        <div className="table-wrap" {...inventoryPage.listProps}>
          <table>
            <thead>
              <tr>
                <th>KODE INVENTARIS</th>
                <th>NAMA BARANG</th>
                <th>KATEGORI</th>
                <th>LOKASI</th>
                <th>STATUS BARANG</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {inventoryPage.items.map((i) => (
                <tr key={i.code}>
                  <td data-label="Kode Inventaris">
                    <strong className="code">{i.code}</strong>
                  </td>
                  <td data-label="Nama Barang">
                    <strong>{i.name}</strong>
                  </td>
                  <td data-label="Kategori">{i.category}</td>
                  <td data-label="Lokasi">{i.location}</td>
                  <td data-label="Status Barang">
                    <Badge status={i.status} />
                  </td>
                  <td data-label="Aksi">
                    <button
                      className="row-action"
                      onClick={() => {
                        setItem(i)
                      }}
                    >
                      Lihat Detail <Icon name="arrow" size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty">
          <Icon name="search" size={28} />
                  <h2>
                    {isInventoryPage
                      ? "Belum menemukan barang yang dicari"
                      : "Inventaris belum tersedia"}
                  </h2>
          {isInventoryPage && (
            <>
              <p>Periksa kata kunci atau tampilkan kembali semua inventaris.</p>
              <Button
                variant="secondary"
                onClick={() => {
                  setInventoryQuery("")
                  setCategory("")
                  setStatus("")
                }}
              >
                Tampilkan Semua Barang
              </Button>
            </>
          )}
        </div>
      )}
      <Pagination
        controls={inventoryPage.controls}
        label="katalog inventaris"
        unit="barang"
      />
    </section>
  )
  const loanTable = (list: Loan[], showPagination = false) => (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2>
            {page === "dashboard"
              ? "Aktivitas peminjaman terbaru"
              : "Transaksi milik Anda"}
          </h2>
          <p>
            Pengajuan belum aktif sebelum persetujuan dan penyerahan barang.
          </p>
        </div>
        {page === "dashboard" && (
          <button className="link-btn" onClick={() => navigate("loans")}>
            Lihat Semua Peminjaman <Icon name="arrow" size={14} />
          </button>
        )}
      </div>
      {list.length ? (
        <div className="table-wrap" {...(showPagination ? loansPage.listProps : {})}>
          <table>
            <thead>
              <tr>
                <th>BARANG / ID TRANSAKSI</th>
                <th>TANGGAL PENGAJUAN</th>
                <th>BATAS KEMBALI</th>
                <th>STATUS TRANSAKSI</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {list.map((l) => (
                <tr key={l.id}>
                  <td data-label="Barang / Id Transaksi">
                    <strong>{l.item.name}</strong>
                    <small>{l.id}</small>
                  </td>
                  <td data-label="Tanggal Pengajuan">{date(l.submitted)}</td>
                  <td data-label="Batas Kembali">
                    {date(l.due)}
                    {l.status === "Menunggu Persetujuan" && (
                      <small>Rencana · belum dikonfirmasi</small>
                    )}
                  </td>
                  <td data-label="Status Transaksi">
                    <StageBadge status={l.status} />
                  </td>
                  <td data-label="Aksi">
                    <button className="row-action" onClick={() => setDetail(l)}>
                      Pantau Peminjaman <Icon name="arrow" size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty">
          <Icon name="swap" size={28} />
          <h2>Belum ada peminjaman pada status ini</h2>
          <p>Cari barang yang tersedia untuk memulai pengajuan baru.</p>
          <Button variant="secondary" onClick={() => navigate("inventory")}>
            Temukan Barang
          </Button>
        </div>
      )}
      {showPagination && (
        <Pagination
          controls={loansPage.controls}
          label={page === "history" ? "riwayat peminjaman" : "peminjaman saya"}
          unit="transaksi"
        />
      )}
    </section>
  )

  return (
    <>
      <AppIdentity />
      <div className="app portal student-app">
        <AppNavigation
          role="Peminjam"
          active={page}
          primaryKeys={["dashboard", "inventory", "apply", "loans"]}
          entries={borrowerNavigation}
          onNavigate={navigate}
          onLogout={() => setLogoutOpen(true)}
        />

        <main id="main-content" tabIndex={-1} aria-label="Konten utama Peminjam">
          <header className="topbar">
            <FeatureSearch
              entries={borrowerNavigation}
              onOpen={(key) => {
                if (page === key) return
                if (key === "apply") startApplication()
                else navigate(key)
              }}
            />
            <button
              className="icon-btn notification"
              aria-label="Lihat status pengajuan"
              onClick={() => navigate("loans")}
            >
              <Icon name="bell" />
              <i />
            </button>
            <ProfileTrigger
              name={profile.name}
              detail={profile.nim}
              onClick={() => navigate("profile")}
            />
          </header>
          <div className="content">
            {page === "dashboard" && (
              <>
                <PageTitle
                  eyebrow="RABU, 18 JUNI 2025"
                  title={`Selamat datang, ${profile.name.split(" ")[0]}`}
                  subtitle="Temukan barang yang Anda butuhkan dan pantau peminjaman Anda."
                  actions={
                    <>
                      <Button
                        variant="secondary"
                        icon="search"
                        onClick={() => navigate("inventory")}
                      >
                        Cari Inventaris
                      </Button>
                      <Button icon="plus" onClick={startApplication}>
                        Ajukan Peminjaman
                      </Button>
                    </>
                  }
                />
                <section className="stats">
                  {([
                    [
                      "Menunggu Persetujuan",
                      myLoans.filter((l) => l.status === "Menunggu Persetujuan")
                        .length,
                      "Pengajuan sedang ditinjau",
                      "report",
                      "navy",
                    ],
                    [
                      "Sedang Dipinjam",
                      myLoans.filter((l) => l.status === "Sedang Dipinjam")
                        .length,
                      "Barang telah diterima",
                      "box",
                      "blue",
                    ],
                    [
                      "Transaksi Selesai",
                      myLoans.filter((l) => l.status === "Selesai").length,
                      "Sudah dikembalikan",
                      "check",
                      "green",
                    ],
                    [
                      "Terlambat",
                      myLoans.filter((l) => l.status === "Terlambat").length,
                      "Jaga ketepatan pengembalian",
                      "return",
                      "red",
                    ],
                  ] as const).map(([label, count, sub, icon, color]) => (
                    <article key={label}>
                      <div className={`stat-icon ${color}`}>
                        <Icon name={icon} />
                      </div>
                      <div>
                        <span>{label}</span>
                        <strong>{count}</strong>
                        <small>{sub}</small>
                      </div>
                    </article>
                  ))}
                </section>
                {myLoans.some(
                  (l) =>
                    l.id === "TRX-2025-00845" &&
                    ["Sedang Dipinjam", "Terlambat"].includes(l.status),
                ) && (
                  <div className="student-reminder">
                    <Icon name="return" />
                    <div>
                      <strong>Pengembalian berikutnya: 20 Juni 2025</strong>
                      <p>
                        MacBook Pro 14” M2 · Serahkan langsung ke petugas Lab
                        Multimedia.
                      </p>
                    </div>
                    <button
                      className="link-btn"
                      onClick={() =>
                        setDetail(loans.find((l) => l.id === "TRX-2025-00845")!)
                      }
                    >
                      Lihat transaksi <Icon name="arrow" size={14} />
                    </button>
                  </div>
                )}
                {inventoryTable}
                <div className="section-gap">
                  {loanTable(myLoans.slice(0, 3))}
                </div>
              </>
            )}
            {page === "inventory" && (
              <>
                <PageTitle
                  eyebrow="KATALOG BARANG"
                  title="Cari Inventaris"
                  subtitle="Temukan barang yang tersedia, lalu periksa detailnya sebelum mengajukan peminjaman."
                  actions={
                    <Button icon="qr" onClick={startApplication}>
                      Mulai Pengajuan
                    </Button>
                  }
                />
                {inventoryTable}
              </>
            )}
            {(page === "loans" || page === "history") && (
              <>
                <PageTitle
                  eyebrow="AKTIVITAS SAYA"
                  title={
                    page === "history"
                      ? "Riwayat Peminjaman"
                      : "Peminjaman Saya"
                  }
                  subtitle="Pantau setiap tahap pengajuan, peminjaman, hingga pengembalian barang."
                  actions={
                    page === "loans" ? (
                      <Button icon="plus" onClick={startApplication}>
                        Buat Pengajuan Baru
                      </Button>
                    ) : undefined
                  }
                />
                <LoanStatusFilter
                  key={page}
                  loans={pageLoans}
                  value={tab}
                  onChange={setTab}
                  history={page === "history"}
                />
                {loanTable(loansPage.items, true)}
              </>
            )}
            {page === "apply" && (
              <LoanApplication
                key={applicationItem?.code || "scan"}
                initialItem={applicationItem}
                onSubmit={apply}
                onCancel={() => navigate("inventory")}
              />
            )}
            {page === "profile" && (
              <AccountProfile
                name={profile.name}
                email={profile.email}
                role={`Peminjam · ${profile.kind}`}
                loginMethod="Google atau email kampus"
                fields={[
                  { label: "Nama lengkap", value: profile.name },
                  { label: "NIM/NIP", value: profile.nim },
                  { label: "Email kampus", value: profile.email },
                  { label: "Jenis pengguna", value: profile.kind },
                  { label: "Role / hak akses", value: "Peminjam" },
                  { label: "Program studi", value: "PTIK" },
                  { label: "Universitas", value: "Universitas Negeri Manado" },
                  { label: "Status akun", value: "Aktif" },
                ]}
                onLogout={() => setLogoutOpen(true)}
                actions={
                  <Button
                    variant="secondary"
                    icon="history"
                    onClick={() => navigate("loans")}
                  >
                    Lihat Peminjaman
                  </Button>
                }
              />
            )}
          </div>
          <footer className="app-footer">PTIK UNIMA</footer>
        </main>
        {logoutOpen && (
          <LogoutDialog
            name={profile.name}
            email={profile.email}
            compact
            onCancel={() => setLogoutOpen(false)}
            onConfirm={logout}
          />
        )}
        {notice && (
          <div className="toast" role="status">
            <span>
              <Icon name="check" />
            </span>
            <div>
              <strong>Pengajuan Berhasil</strong>
              <p>{notice}</p>
            </div>
            <button aria-label="Tutup pesan" onClick={() => setNotice("")}>
              <Icon name="close" />
            </button>
          </div>
        )}
        {item && (
          <Modal
            title="Detail Barang"
            subtitle={`${item.code} · ${item.name}`}
            onClose={() => {
              setItem(null)
            }}
          >
            <div className="student-modal-body">
              <ItemOverview item={item} />
              <Badge status={item.status} />
              <dl className="detail-list">
                <div>
                  <dt>Kode inventaris</dt>
                  <dd>{item.code}</dd>
                </div>
                <div>
                  <dt>Kategori</dt>
                  <dd>{item.category}</dd>
                </div>
                <div>
                  <dt>Lokasi</dt>
                  <dd>{item.location}</dd>
                </div>
                <div>
                  <dt>Kondisi</dt>
                  <dd>
                    {item.status === "Rusak"
                      ? "Rusak · menunggu perbaikan"
                      : item.status === "Hilang"
                        ? "Tidak dapat diverifikasi"
                        : "Baik dan lengkap"}
                  </dd>
                </div>
              </dl>
              <div className="info-note">
                Pengajuan memerlukan persetujuan admin. Barang hanya dapat
                diambil setelah konfirmasi.
              </div>
              <div className="modal-actions">
                <Button variant="secondary" onClick={() => setItem(null)}>
                  Tutup
                </Button>
                <Button
                  disabled={item.status !== "Tersedia"}
                  onClick={openApply}
                >
                  {item.status === "Tersedia"
                    ? "Ajukan Peminjaman"
                    : "Tidak Tersedia untuk Dipinjam"}
                </Button>
              </div>
            </div>
          </Modal>
        )}
        {success && (
          <Modal
            title="Pengajuan Berhasil Dikirim"
            subtitle="Konfirmasi pengajuan peminjaman"
            onClose={() => setSuccess(null)}
          >
            <div className="student-modal-body">
              <div className="success-symbol">
                <Icon name="check" size={30} />
              </div>
              <h3>{success.id}</h3>
              <p>
                Pengajuan {success.item.name} telah ditambahkan ke Peminjaman
                Saya.
              </p>
              <StageBadge status="Menunggu Persetujuan" />
              <div className="info-note">
                Tunggu persetujuan admin. Pengajuan belum dianggap aktif sebelum
                barang diserahkan.
              </div>
              <div className="modal-actions">
                <Button
                  onClick={() => {
                    setSuccess(null)
                    navigate("loans")
                  }}
                >
                  Lihat Peminjaman Saya
                </Button>
              </div>
            </div>
          </Modal>
        )}
        {detail && (
          <Modal
            title="Detail Transaksi Saya"
            subtitle={detail.id}
            onClose={() => setDetail(null)}
          >
            <div className="student-modal-body">
              <h3>{detail.item.name}</h3>
              <StageBadge status={detail.status} />
              <dl className="detail-list">
                <div>
                  <dt>Kode barang</dt>
                  <dd>{detail.item.code}</dd>
                </div>
                <div>
                  <dt>Peminjam</dt>
                  <dd>
                    {detail.borrower || profile.name} ·{" "}
                    {detail.identity || profile.nim}
                  </dd>
                </div>
                <div>
                  <dt>Tanggal pengajuan</dt>
                  <dd>{date(detail.submitted)}</dd>
                </div>
                <div>
                  <dt>Rencana peminjaman</dt>
                  <dd>{date(detail.start)}</dd>
                </div>
                <div>
                  <dt>Tanggal penyerahan</dt>
                  <dd>
                    {detail.handover
                      ? date(detail.handover)
                      : "Belum diserahkan"}
                  </dd>
                </div>
                <div>
                  <dt>
                    {detail.handover
                      ? "Batas pengembalian"
                      : "Rencana pengembalian"}
                  </dt>
                  <dd>{date(detail.due)}</dd>
                </div>
                <div>
                  <dt>Pengembalian aktual</dt>
                  <dd>
                    {detail.returned
                      ? date(detail.returned)
                      : "Belum dikembalikan"}
                  </dd>
                </div>
              </dl>
              <div className="info-note">{detail.note}</div>
              <ProcessHistory
                key={detail.id}
                events={detail.history}
                formatTime={date}
              />
              <div className="evidence-grid">
                {detail.photoUrl && (
                  <div>
                    <strong>Foto sebelum dipinjam</strong>
                    <img src={detail.photoUrl} alt="Dokumentasi peminjaman" />
                  </div>
                )}
                {detail.returnPhotoUrl && (
                  <div>
                    <strong>Foto pengembalian</strong>
                    <img
                      src={detail.returnPhotoUrl}
                      alt="Dokumentasi pengembalian"
                    />
                  </div>
                )}
              </div>
              <div className="modal-actions">
                {["Sedang Dipinjam", "Terlambat"].includes(detail.status) && (
                  <Button
                    icon="return"
                    onClick={() => {
                      setReturning(detail)
                      setReturnPhoto(null)
                      setReturnNote("")
                      setReturnCondition("Baik")
                      setDetail(null)
                      setFormError("")
                    }}
                  >
                    Ajukan Pengembalian
                  </Button>
                )}
                <Button variant="secondary" onClick={() => setDetail(null)}>
                  Tutup
                </Button>
              </div>
            </div>
          </Modal>
        )}
        {returning && (
          <Modal
            title="Ajukan Pengembalian Barang"
            subtitle={`${returning.id} · ${returning.item.name}`}
            onClose={() => setReturning(null)}
          >
            <form onSubmit={submitReturn} noValidate>
              <ItemOverview item={returning.item} />
              <div className="form-grid">
                <label>
                  Nama peminjam
                  <input readOnly value={returning.borrower || profile.name} />
                </label>
                <label>
                  NIM/NIP
                  <input readOnly value={returning.identity || profile.nim} />
                </label>
                <label>
                  Tanggal peminjaman
                  <input
                    readOnly
                    value={date(returning.handover || returning.start)}
                  />
                </label>
                <label>
                  Tanggal pengembalian
                  <input readOnly value="18 Jun 2025" />
                </label>
                <label className="wide">
                  Kondisi barang <span>*</span>
                  <select
                    value={returnCondition}
                    onChange={(e) => setReturnCondition(e.target.value)}
                  >
                    <option>Baik</option>
                    <option>Rusak ringan</option>
                    <option>Rusak berat</option>
                  </select>
                </label>
                <label className="wide">
                  Keterangan kondisi <span>*</span>
                  <textarea
                    required
                    value={returnNote}
                    onChange={(e) => setReturnNote(e.target.value)}
                    placeholder="Jelaskan kondisi dan kelengkapan barang saat dikembalikan"
                  />
                </label>
                <div className="wide">
                  <PhotoUpload
                    label="Foto kondisi barang saat pengembalian"
                    required
                    value={returnPhoto}
                    onChange={setReturnPhoto}
                    invalid={!!formError}
                  />
                </div>
              </div>
              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}
              <div className="info-note">
                Pengembalian baru selesai setelah foto dan kondisi diverifikasi
                admin.
              </div>
              <div className="modal-actions">
                <Button variant="secondary" onClick={() => setReturning(null)}>
                  Batal
                </Button>
                <Button type="submit" icon="return">
                  Ajukan Pengembalian
                </Button>
              </div>
            </form>
          </Modal>
        )}
      </div>
    </>
  )
}
