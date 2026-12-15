import { useState, type FormEvent, type ComponentType } from "react"
import {
  Icon,
  Button,
  Badge,
  Modal,
  PageTitle,
  inventory,
  type AdminRequest,
} from "./App"
import "./portal.css"
import { useDemo, demoUsers } from "./DemoContext"
import {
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
import type { PublicActivity } from "./PublicActivityCarousel"
import LoginPage from "./LoginPage"
import NotificationCenter, { type LoanNotice } from "./NotificationCenter"
import { campusDate, recordTransition, type LoanStatus, type ProcessEvent } from "./loanTimeline"
import HelpCenter from "./HelpCenter"

const borrowerNavigation: NavigationItem[] = [
  { key: "dashboard", label: "Dashboard", icon: "home", keywords: "dasbor beranda" },
  { key: "inventory", label: "Cari Inventaris", icon: "box", keywords: "katalog cari barang stok" },
  { key: "apply", label: "Ajukan Peminjaman", icon: "qr", keywords: "scan qr pindai label pengajuan baru" },
  { key: "loans", label: "Peminjaman Saya", icon: "swap", keywords: "transaksi status pengajuan pengembalian" },
  { key: "history", label: "Riwayat Peminjaman", icon: "history", keywords: "riwayat transaksi selesai ditolak" },
  { key: "help", label: "Bantuan", icon: "list", keywords: "hubungi admin operator aduan kendala bantuan email FAQ" },
  { key: "profile", label: "Profil Saya", icon: "user", account: true, keywords: "akun pengaturan" },
]

type Item = typeof inventory[number]
type Loan = {
  id: string
  item: Item
  status: LoanStatus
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
function StageBadge({ status }: { status: LoanStatus }) {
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

function borrowerNotices(loans: Loan[], today: string): LoanNotice[] {
  const notices: LoanNotice[] = []
  for (const loan of loans) {
    const subject = `${loan.item.name} · ${loan.id}`
    for (const [index, event] of (loan.history ?? []).entries()) {
      const id = `borrower:${loan.id}:${index}`
      if (event.phase === "Keputusan pengajuan") {
        notices.push({
          id, loanId: loan.id, title: event.title || event.phase,
          description: event.title === "Pengajuan disetujui"
            ? `${subject}. Hubungi petugas untuk penyerahan barang.`
            : subject,
          icon: event.title === "Pengajuan ditolak" ? "close" : "check", time: event.time,
        })
      } else if (
        event.phase === "Penyerahan barang" ||
        event.phase === "Pengajuan pengembalian" ||
        (event.phase === "Pemeriksaan kondisi" && event.title === "Pengembalian perlu diperbaiki") ||
        (event.phase === "Peminjaman selesai" && event.time)
      ) {
        if (!event.title && event.phase !== "Peminjaman selesai") continue
        notices.push({ id, loanId: loan.id, title: event.title || event.phase, description: subject, icon: "return", time: event.time })
      }
    }
    if (loan.status === "Sedang Dipinjam" || loan.status === "Terlambat") {
      const overdue = loan.status === "Terlambat" || loan.due < today
      notices.push({
        id: `borrower:${loan.id}:due:${loan.due}:${overdue}`,
        loanId: loan.id,
        title: overdue ? "Batas pengembalian telah lewat" : "Ingat jadwal pengembalian",
        description: `${subject} · Batas ${date(loan.due)}`,
        icon: "return",
      })
    }
  }
  return notices.sort((a, b) => (b.time || "").localeCompare(a.time || ""))
}

export default function Portal({
  Admin,
}: {
  Admin: ComponentType<{
    onLogout: () => void
    pendingRequests?: AdminRequest[]
    onUpdateRequest?: (id: string, status: LoanStatus, note?: string) => void
    readNotices: ReadonlySet<string>
    onReadNotices: (ids: string[]) => void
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
    initialLoans.map<Loan>((loan) => ({
      borrower: demoUsers[0].name,
      identity: demoUsers[0].nim,
      ...loan,
      history: [
        { phase: "Pengajuan dikirim", time: loan.submitted },
        ...(loan.handover ? [{ phase: "Penyerahan barang" as const, time: loan.handover }] : []),
        ...(loan.returned ? [{ phase: "Pengajuan pengembalian" as const, title: "Barang dikembalikan", time: loan.returned }] : []),
      ],
    })),
  )
  const [detail, setDetail] = useState<Loan | null>(null)
  const [success, setSuccess] = useState<Loan | null>(null)
  const [formError, setFormError] = useState("")
  const [returning, setReturning] = useState<Loan | null>(null)
  const [returnCondition, setReturnCondition] = useState("Baik")
  const [returnNote, setReturnNote] = useState("")
  const [returnPhoto, setReturnPhoto] = useState<Photo | null>(null)
  const [readNotices, setReadNotices] = useState<ReadonlySet<string>>(() => new Set())
  const markNoticesRead = (ids: string[]) => setReadNotices((current) => new Set([...current, ...ids]))
  const navigate = (target: string) => {
    setPage(target)
    setTab("Semua")
    setInventoryQuery("")
    setCategory("")
    setStatus("")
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
    const time = new Date().toISOString()
    const loan: Loan = {
      id: `AJU-${campusDate(time).slice(0, 4)}-${String(129 + loans.length).padStart(5, "0")}`,
      item: data.item,
      status: "Menunggu Persetujuan",
      submitted: campusDate(time),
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
      history: recordTransition("Menunggu Persetujuan", time, "Pengajuan dikirim peminjam beserta dokumentasi foto."),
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
    const time = new Date().toISOString()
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
                ...recordTransition("Menunggu Verifikasi Pengembalian", time, returnNote),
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
  const today = campusDate()
  const returnReminder = myLoans
    .filter((loan) => loan.status === "Sedang Dipinjam" || loan.status === "Terlambat")
    .sort((a, b) => a.due.localeCompare(b.due))[0]
  const search = inventoryQuery.trim().toLowerCase()
  const hasInventoryFilters = Boolean(inventoryQuery || category || status)
  const resetInventoryFilters = () => {
    setInventoryQuery("")
    setCategory("")
    setStatus("")
  }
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
      <LoginPage
        role={role}
        onRoleChange={(nextRole) => {
          setRole(nextRole)
          setLoginError("")
        }}
        passwordVisible={visible}
        onTogglePassword={() => setVisible((current) => !current)}
        error={loginError}
        onSubmit={login}
        campusLogin={campusLogin}
        onCampusLoginChange={setCampusLogin}
        users={users}
        onSelectUser={(user) => {
          setProfile(user)
          setSession("Peminjam")
          setCampusLogin(false)
          setLoginError("")
        }}
        activity={publicBorrowingActivity}
      />
    )
  if (session === "Admin")
    return (
      <Admin
        onLogout={logout}
        readNotices={readNotices}
        onReadNotices={markNoticesRead}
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
          const time = new Date().toISOString()
          const today = campusDate(time)
          const loan: Loan = {
            id: `AJU-${today.slice(0, 4)}-${String(129 + loans.length).padStart(5, "0")}`,
            borrower,
            identity:
              users.find(
                (user) => user.name === borrower || user.nim === borrower,
              )?.nim || "PETUGAS-PTIK",
            item: selected,
            start: today,
            due,
            submitted: today,
            status: "Menunggu Persetujuan",
            purpose,
            note: "Dicatat oleh petugas; menunggu persetujuan dan penyerahan.",
            history: recordTransition("Menunggu Persetujuan", time, "Dicatat oleh petugas."),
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
          const time = new Date().toISOString()
          const today = campusDate(time)
          const actualStatus =
            nextStatus === "Sedang Dipinjam" &&
            target.status === "Menunggu Verifikasi Pengembalian" &&
            target.due < today
              ? "Terlambat"
              : nextStatus
          setLoans((current) =>
            current.map((loan) =>
              loan.id === id
                ? {
                    ...loan,
                    status: actualStatus,
                    note: note || loan.note,
                    handover:
                      nextStatus === "Sedang Dipinjam" && loan.status === "Menunggu Penyerahan"
                        ? today
                        : loan.handover,
                    returned:
                      nextStatus === "Selesai" ? today : loan.returned,
                    history: [
                      ...(loan.history || []),
                      ...recordTransition(actualStatus, time, note || "Diperbarui Admin.", loan.status),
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
    <section className="panel" aria-label="Inventaris PTIK">
      <div className="toolbar">
        <div className="result-count">
          <strong>Inventaris PTIK</strong>
          <span role="status">{rows.length} barang ditemukan</span>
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
            <button type="button" className="catalog-reset" aria-disabled={!hasInventoryFilters}
              onClick={() => hasInventoryFilters && resetInventoryFilters()}>
              Atur Ulang Filter
            </button>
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
          <h2>{isInventoryPage && hasInventoryFilters ? "Tidak ada barang yang cocok" : "Inventaris belum tersedia"}</h2>
          {isInventoryPage && hasInventoryFilters && (
            <p>Coba kata kunci lain atau pilih Atur Ulang Filter untuk melihat semua barang.</p>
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
            <NotificationCenter
              items={borrowerNotices(myLoans, today)}
              read={readNotices}
              onRead={markNoticesRead}
              onOpen={(id) => {
                const loan = myLoans.find((entry) => entry.id === id)
                if (!loan) return
                navigate(loan.status === "Selesai" || loan.status === "Ditolak" ? "history" : "loans")
                setDetail(loan)
              }}
            />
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
                  eyebrow="Portal Peminjam"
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
                {returnReminder && (
                  <div className="student-reminder">
                    <Icon name="return" />
                    <div>
                      <strong>{returnReminder.due < today ? "Batas pengembalian terlewati" : "Batas pengembalian"}: {date(returnReminder.due)}</strong>
                      <p>
                        {returnReminder.item.name} · Koordinasikan penyerahan dengan petugas di {returnReminder.item.location}.
                      </p>
                    </div>
                    <button
                      className="link-btn"
                      onClick={() => setDetail(returnReminder)}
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
              <div className="borrower-application">
                <LoanApplication
                  key={applicationItem?.code || "scan"}
                  initialItem={applicationItem}
                  onSubmit={apply}
                  onCancel={() => navigate("inventory")}
                />
              </div>
            )}
            {page === "help" && (
              <HelpCenter role="Peminjam" adminEmail={adminAccount.email} onOpenLoans={() => navigate("loans")} />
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
                  <dt>Pengembalian tercatat</dt>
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
                status={detail.status}
                events={detail.history}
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
