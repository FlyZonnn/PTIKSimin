import { useEffect, useState, type FormEvent, type ComponentType } from "react"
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
}
const profile = { name: "Nadia Putri", nim: "K3522051" }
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
const dummyPublicBorrowingActivity = [
  {
    borrower: "Rizky Aditya",
    identity: "K3522068",
    item: "Sony Alpha A6400",
    due: "13 Jun 2025",
    status: "Terlambat",
  },
  {
    borrower: "Dr. Maya Lestari",
    identity: "NIP 198705142019032",
    item: "Lenovo ThinkPad E14",
    due: "16 Jun 2025",
    status: "Terlambat",
  },
]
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
  }>
}) {
  const [session, setSession] = useState<"Admin" | "Peminjam" | null>(null)
  const [role, setRole] = useState<"Admin" | "Peminjam">("Peminjam")
  const [visible, setVisible] = useState(false)
  const [loginError, setLoginError] = useState("")
  const [page, setPage] = useState("dashboard")
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("")
  const [status, setStatus] = useState("")
  const [tab, setTab] = useState("Semua")
  const [item, setItem] = useState<Item | null>(null)
  const [applying, setApplying] = useState(false)
  const [loans, setLoans] = useState<Loan[]>(initialLoans)
  const [detail, setDetail] = useState<Loan | null>(null)
  const [success, setSuccess] = useState<Loan | null>(null)
  const [formError, setFormError] = useState("")
  const [start, setStart] = useState("2025-06-19")
  const [due, setDue] = useState("")
  const [purpose, setPurpose] = useState("")
  const [borrowerName, setBorrowerName] = useState(profile.name)
  const [borrowerIdentity, setBorrowerIdentity] = useState(profile.nim)
  const [loanPhoto, setLoanPhoto] = useState<File | null>(null)
  const [returning, setReturning] = useState<Loan | null>(null)
  const [returnCondition, setReturnCondition] = useState("Baik")
  const [returnNote, setReturnNote] = useState("")
  const [returnPhoto, setReturnPhoto] = useState<File | null>(null)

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
    setQuery("")
  }
  const logout = () => {
    setSession(null)
    navigate("dashboard")
    setLoginError("")
  }
  function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (
      form.get("identity") !== (role === "Peminjam" ? profile.nim : "admin") ||
      form.get("password") !== "ptik123"
    ) {
      setLoginError(
        "NIM/NIP atau ID pengguna maupun kata sandi tidak sesuai. Gunakan akun demo yang tercantum di bawah.",
      )
      return
    }
    setLoginError("")
    setSession(role)
  }
  function apply(e: FormEvent) {
    e.preventDefault()
    if (
      !item ||
      !borrowerName.trim() ||
      !borrowerIdentity.trim() ||
      !start ||
      !due ||
      !purpose.trim() ||
      !loanPhoto
    ) {
      setFormError(
        "Lengkapi seluruh data dan unggah foto barang yang akan dipinjam.",
      )
      return
    }
    if (start < "2025-06-18" || due < start) {
      setFormError(
        "Tanggal pinjam minimal 18 Juni 2025 dan pengembalian tidak boleh sebelum peminjaman.",
      )
      return
    }
    const loan: Loan = {
      id: `AJU-2025-${String(129 + loans.length - initialLoans.length).padStart(5, "0")}`,
      item,
      status: "Menunggu Persetujuan",
      submitted: "2025-06-18",
      start,
      due,
      note: `Keperluan: ${purpose}. Menunggu pemeriksaan dan persetujuan admin.`,
      borrower: borrowerName,
      identity: borrowerIdentity,
      purpose,
      photoName: loanPhoto.name,
      photoUrl: URL.createObjectURL(loanPhoto),
    }
    setLoans([loan, ...loans])
    setSuccess(loan)
    setApplying(false)
    setItem(null)
    setPurpose("")
    setDue("")
    setLoanPhoto(null)
    setFormError("")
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
              returnPhotoUrl: URL.createObjectURL(returnPhoto),
              note: "Pengembalian telah diajukan dan menunggu verifikasi admin.",
            }
          : loan,
      ),
    )
    setReturning(null)
    setDetail(null)
    setReturnPhoto(null)
    setReturnNote("")
    setFormError("")
    navigate("loans")
  }

  const publicBorrowingActivity = [
    ...loans
      .filter(
        (loan) =>
          (loan.borrower || profile.name) === profile.name &&
          ["Sedang Dipinjam", "Terlambat"].includes(loan.status),
      )
      .map((loan) => ({
        borrower: loan.borrower || profile.name,
        identity: loan.identity || profile.nim,
        item: loan.item.name,
        due: date(loan.due),
        status: loan.status,
      })),
    ...dummyPublicBorrowingActivity,
  ]

  if (!session)
    return (
      <div className="portal login-page">
        <section className="login-story">
          <div className="brand">
            <div className="brand-mark">P</div>
            <div>
              <strong>PTIK INVENTARIS</strong>
              <span>Universitas Negeri Manado</span>
            </div>
          </div>
          <div>
            <span className="login-eyebrow">SISTEM INVENTARIS BARANG</span>
            <h1>
              Satu akses.
              <br />
              Semua kebutuhan
              <br />
              peminjaman.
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
          <div className="public-activity" aria-label="Transparansi peminjaman aktif">
            <div className="public-activity-head">
              <div>
                <span className="live-indicator" />
                <strong>Transparansi Peminjaman</strong>
              </div>
              <small>DATA SIMULASI · DIPERBARUI HARI INI</small>
            </div>
            <div className="activity-ticker" aria-live="off">
              {publicBorrowingActivity.map((activity, index) => (
                <article
                  className="public-loan"
                  key={`${activity.identity}-${activity.item}`}
                  data-order={index + 1}
                >
                  <div className="public-avatar">
                    {activity.borrower
                      .split(" ")
                      .slice(0, 2)
                      .map((name) => name[0])
                      .join("")}
                  </div>
                  <div className="public-loan-main">
                    <strong>{activity.borrower}</strong>
                    <span>
                      {activity.identity} · {activity.item}
                    </span>
                  </div>
                  <div className="public-loan-status">
                    <span
                      className={
                        activity.status === "Terlambat"
                          ? "public-status late"
                          : "public-status active"
                      }
                    >
                      {activity.status}
                    </span>
                    <small>
                      {activity.status === "Terlambat"
                        ? `Seharusnya kembali ${activity.due}`
                        : `Kembali ${activity.due}`}
                    </small>
                  </div>
                </article>
              ))}
            </div>
            <p>
              Peminjaman tercatat secara terbuka untuk menjaga tanggung jawab,
              ketepatan waktu, dan kondisi inventaris bersama.
            </p>
          </div>
          <small>
            PTIK UNIMA · Prototipe UTS Interaksi Manusia dan Komputer
          </small>
        </section>
        <section className="login-main">
          <div className="login-card">
            <span className="section-eyebrow">SELAMAT DATANG</span>
            <h2>Masuk ke Sistem Inventaris</h2>
            <p>Silakan masuk menggunakan akun Anda.</p>
            <form onSubmit={login} className="form-grid">
              <fieldset className="wide role-picker">
                <legend>Masuk sebagai</legend>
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
                NIM/NIP atau ID pengguna <span>*</span>
                <input
                  name="identity"
                  required
                  placeholder={
                    role === "Peminjam"
                      ? "Masukkan NIM atau NIP"
                      : "Masukkan ID admin"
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
                  Masuk
                </Button>
              </div>
            </form>
            <div className="demo-note">
              <strong>Akun demo · bukan autentikasi sungguhan</strong>
              <p>
                {role === "Peminjam"
                  ? "NIM/NIP: K3522051"
                  : "ID pengguna: admin"}
                <br />
                Kata sandi: ptik123
              </p>
              <span>
                Data hanya simulasi dan akan direset saat halaman dimuat ulang.
              </span>
            </div>
          </div>
          <small className="login-footer">
            PTIK INVENTARIS · Universitas Negeri Manado
          </small>
        </section>
      </div>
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
        }))}
        onUpdateRequest={(id, nextStatus, note) =>
          setLoans((current) =>
            current.map((loan) =>
              loan.id === id
                ? {
                    ...loan,
                    status: nextStatus as Stage,
                    note: note || loan.note,
                    handover:
                      nextStatus === "Sedang Dipinjam"
                        ? "2025-06-18"
                        : loan.handover,
                    returned:
                      nextStatus === "Selesai" ? "2025-06-18" : loan.returned,
                  }
                : loan,
            ),
          )
        }
      />
    )

  const rows = inventory.filter(
    (i) =>
      `${i.name} ${i.code}`.toLowerCase().includes(query.toLowerCase()) &&
      (!category || i.category === category) &&
      (!status || i.status === status),
  )
  const activeLoans = loans
    .filter((l) =>
      page === "history"
        ? l.status === "Selesai" || l.status === "Ditolak"
        : true,
    )
    .filter((l) => tab === "Semua" || l.status === tab)
  const openApply = () => {
    setApplying(true)
    setFormError("")
  }
  const startApplication = () => {
    setItem(
      inventory.find((candidate) => candidate.status === "Tersedia") || null,
    )
    setApplying(true)
    setFormError("")
  }
  const inventoryTable = (
    <section className="panel">
      <div className="toolbar">
        <div className="result-count">
          <strong>Inventaris PTIK</strong>
          <span>{rows.length} barang ditemukan · status terkini</span>
        </div>
        <div className="student-filters">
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
            {["Tersedia", "Dipinjam", "Terlambat", "Rusak", "Hilang"].map(
              (s) => (
                <option key={s}>{s}</option>
              ),
            )}
          </select>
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
                <th>STATUS BARANG</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((i) => (
                <tr key={i.code}>
                  <td>
                    <strong className="code">{i.code}</strong>
                  </td>
                  <td>
                    <strong>{i.name}</strong>
                  </td>
                  <td>{i.category}</td>
                  <td>{i.location}</td>
                  <td>
                    <Badge status={i.status} />
                  </td>
                  <td>
                    <button
                      className="row-action"
                      onClick={() => {
                        setItem(i)
                        setApplying(false)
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
          <h2>Barang tidak ditemukan</h2>
          <p>Coba kata kunci atau filter lain.</p>
          <Button
            variant="secondary"
            onClick={() => {
              setQuery("")
              setCategory("")
              setStatus("")
            }}
          >
            Atur Ulang
          </Button>
        </div>
      )}
    </section>
  )
  const loanTable = (list: Loan[]) => (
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
            Lihat semua <Icon name="arrow" size={14} />
          </button>
        )}
      </div>
      {list.length ? (
        <div className="table-wrap">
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
                  <td>
                    <strong>{l.item.name}</strong>
                    <small>{l.id}</small>
                  </td>
                  <td>{date(l.submitted)}</td>
                  <td>
                    {date(l.due)}
                    {l.status === "Menunggu Persetujuan" && (
                      <small>Rencana · belum dikonfirmasi</small>
                    )}
                  </td>
                  <td>
                    <StageBadge status={l.status} />
                  </td>
                  <td>
                    <button className="row-action" onClick={() => setDetail(l)}>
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
          <Icon name="swap" size={28} />
          <h2>Belum ada transaksi</h2>
          <p>Tidak ada transaksi pada status ini.</p>
          <Button variant="secondary" onClick={() => navigate("inventory")}>
            Cari Inventaris
          </Button>
        </div>
      )}
    </section>
  )

  return (
    <div className="app portal student-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">P</div>
          <div>
            <strong>PTIK</strong>
            <span>Inventaris · Peminjam</span>
          </div>
        </div>
        <nav aria-label="Navigasi peminjam">
          <span className="nav-label">MENU PEMINJAM</span>
          {([
            ["dashboard", "grid", "Dashboard"],
            ["inventory", "box", "Cari Inventaris"],
            ["loans", "swap", "Peminjaman Saya"],
            ["history", "report", "Riwayat Peminjaman"],
            ["profile", "grid", "Profil Saya"],
          ] as const).map(([key, icon, label]) => (
            <button
              key={key}
              className={page === key ? "active" : ""}
              onClick={() => navigate(key)}
            >
              <Icon name={icon} />
              {label}
            </button>
          ))}
          <button onClick={logout}>
            <Icon name="return" />
            Keluar
          </button>
        </nav>
        <div className="sidebar-foot">
          <div className="help">
            <strong>Alur peminjaman</strong>
            <span>Ajukan → Persetujuan → Penyerahan → Pengembalian</span>
          </div>
          <div className="version">
            PTIK UNIMA <span>Mode prototipe</span>
          </div>
        </div>
      </aside>
      <main>
        <header className="topbar">
          <strong className="student-app-name">PTIK INVENTARIS</strong>
          <div className="global-search">
            <Icon name="search" />
            <input
              aria-label="Cari nama atau kode inventaris"
              placeholder="Cari nama atau kode barang..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                if (page !== "inventory" && page !== "dashboard")
                  setPage("inventory")
              }}
            />
          </div>
          <button
            className="icon-btn notification"
            aria-label="Lihat status pengajuan"
            onClick={() => navigate("loans")}
          >
            <Icon name="bell" />
            <i />
          </button>
          <button
            className="user student-user"
            onClick={() => navigate("profile")}
          >
            <div className="avatar">NP</div>
            <div>
              <strong>{profile.name}</strong>
              <small>{profile.nim}</small>
            </div>
          </button>
        </header>
        <div className="content">
          {page === "dashboard" && (
            <>
              <PageTitle
                eyebrow="RABU, 18 JUNI 2025"
                title="Selamat datang, Nadia"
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
                    loans.filter((l) => l.status === "Menunggu Persetujuan")
                      .length,
                    "Pengajuan sedang ditinjau",
                    "report",
                    "navy",
                  ],
                  [
                    "Sedang Dipinjam",
                    loans.filter((l) => l.status === "Sedang Dipinjam").length,
                    "Barang telah diterima",
                    "box",
                    "blue",
                  ],
                  [
                    "Transaksi Selesai",
                    loans.filter((l) => l.status === "Selesai").length,
                    "Sudah dikembalikan",
                    "check",
                    "green",
                  ],
                  [
                    "Terlambat",
                    loans.filter((l) => l.status === "Terlambat").length,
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
              {inventoryTable}
              <div className="section-gap">{loanTable(loans.slice(0, 3))}</div>
            </>
          )}
          {page === "inventory" && (
            <>
              <PageTitle
                eyebrow="KATALOG BARANG"
                title="Cari Inventaris"
                subtitle="Periksa ketersediaan dan detail barang sebelum mengajukan peminjaman."
              />
              {inventoryTable}
            </>
          )}
          {(page === "loans" || page === "history") && (
            <>
              <PageTitle
                eyebrow="AKTIVITAS SAYA"
                title={
                  page === "history" ? "Riwayat Peminjaman" : "Peminjaman Saya"
                }
                subtitle="Hanya pengajuan dan transaksi milik akun ini yang ditampilkan."
                actions={
                  page === "loans" ? (
                    <Button icon="plus" onClick={startApplication}>
                      Ajukan Peminjaman
                    </Button>
                  ) : undefined
                }
              />
              <div className="tabs student-tabs">
                {[
                  "Semua",
                  ...(page === "history"
                    ? ["Selesai", "Ditolak"]
                    : [
                        "Menunggu Persetujuan",
                        "Menunggu Penyerahan",
                        "Sedang Dipinjam",
                        "Menunggu Verifikasi Pengembalian",
                        "Terlambat",
                        "Selesai",
                        "Ditolak",
                      ]),
                ].map((s) => (
                  <button
                    key={s}
                    className={tab === s ? "active" : ""}
                    onClick={() => setTab(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {loanTable(activeLoans)}
            </>
          )}
          {page === "profile" && (
            <>
              <PageTitle
                eyebrow="AKUN PEMINJAM"
                title="Profil Saya"
                subtitle="Identitas peminjam digunakan otomatis pada setiap pengajuan."
              />
              <section className="panel profile-panel">
                <div className="profile-heading">
                  <div className="avatar">NP</div>
                  <div>
                    <h2>{profile.name}</h2>
                    <p>Peminjam · Mahasiswa / Dosen PTIK</p>
                  </div>
                </div>
                <dl className="detail-list">
                  <div>
                    <dt>Nama lengkap</dt>
                    <dd>{profile.name}</dd>
                  </div>
                  <div>
                    <dt>NIM/NIP</dt>
                    <dd>{profile.nim}</dd>
                  </div>
                  <div>
                    <dt>Universitas</dt>
                    <dd>Universitas Negeri Manado</dd>
                  </div>
                  <div>
                    <dt>Program studi</dt>
                    <dd>PTIK</dd>
                  </div>
                  <div>
                    <dt>Peran akun</dt>
                    <dd>Peminjam</dd>
                  </div>
                </dl>
                <div className="info-note">
                  <Icon name="check" />
                  Profil simulasi untuk presentasi. Tidak terhubung ke data
                  akademik.
                </div>
                <Button variant="secondary" onClick={logout}>
                  Keluar
                </Button>
              </section>
            </>
          )}
        </div>
      </main>
      {item && (
        <Modal
          title={applying ? "Ajukan Peminjaman" : "Detail Barang"}
          subtitle={`${item.code} · ${item.name}`}
          onClose={() => {
            setItem(null)
            setApplying(false)
          }}
        >
          {!applying ? (
            <div className="student-modal-body">
              <div className="item-visual">
                <Icon name="box" size={52} />
              </div>
              <h3>{item.name}</h3>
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
          ) : (
            <form onSubmit={apply}>
              <div className="form-grid">
                <label>
                  Nama peminjam <span>*</span>
                  <input
                    required
                    value={borrowerName}
                    onChange={(e) => setBorrowerName(e.target.value)}
                    placeholder="Nama lengkap mahasiswa atau dosen"
                  />
                </label>
                <label>
                  NIM/NIP <span>*</span>
                  <input
                    required
                    value={borrowerIdentity}
                    onChange={(e) => setBorrowerIdentity(e.target.value)}
                    placeholder="Masukkan NIM atau NIP"
                  />
                </label>
                <label className="wide">
                  Barang tersedia <span>*</span>
                  <select
                    required
                    value={item.code}
                    onChange={(e) =>
                      setItem(
                        inventory.find(
                          (candidate) => candidate.code === e.target.value,
                        ) || null,
                      )
                    }
                  >
                    {inventory
                      .filter((candidate) => candidate.status === "Tersedia")
                      .map((candidate) => (
                        <option key={candidate.code} value={candidate.code}>
                          {candidate.code} — {candidate.name} ·{" "}
                          {candidate.location}
                        </option>
                      ))}
                  </select>
                </label>
                <label>
                  Tanggal pinjam <span>*</span>
                  <input
                    required
                    type="date"
                    min="2025-06-18"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                  />
                </label>
                <label>
                  Rencana pengembalian <span>*</span>
                  <input
                    required
                    type="date"
                    min={start || "2025-06-18"}
                    value={due}
                    onChange={(e) => setDue(e.target.value)}
                  />
                </label>
                <label className="wide">
                  Tujuan / keperluan <span>*</span>
                  <textarea
                    required
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    placeholder="Jelaskan keperluan peminjaman barang"
                  />
                </label>
                <label className="wide upload-field">
                  Foto barang yang akan dipinjam <span>*</span>
                  <input
                    required
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={(e) => setLoanPhoto(e.target.files?.[0] || null)}
                  />
                  <small>
                    Unggah foto terbaru atau gunakan kamera perangkat.
                  </small>
                </label>
              </div>
              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}
              <div className="info-note">
                Setelah dikirim, status pengajuan adalah Menunggu Persetujuan,
                bukan peminjaman aktif.
              </div>
              <div className="modal-actions">
                <Button variant="secondary" onClick={() => setApplying(false)}>
                  Batal
                </Button>
                <Button type="submit" icon="check">
                  Kirim Pengajuan
                </Button>
              </div>
            </form>
          )}
        </Modal>
      )}
      {success && (
        <Modal
          title="Pengajuan Berhasil Dikirim"
          subtitle="Konfirmasi pengajuan · mode prototipe"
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
                  {detail.handover ? date(detail.handover) : "Belum diserahkan"}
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
            <div className="modal-actions">
              {detail.status === "Sedang Dipinjam" && (
                <Button
                  icon="return"
                  onClick={() => {
                    setReturning(detail)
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
          <form onSubmit={submitReturn}>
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
              <label className="wide upload-field">
                Foto kondisi barang <span>*</span>
                <input
                  required
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(e) => setReturnPhoto(e.target.files?.[0] || null)}
                />
                <small>Ambil atau unggah foto barang saat pengembalian.</small>
              </label>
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
                Kirim Pengembalian
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
