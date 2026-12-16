import { useState, type FormEvent } from "react"
import { Button, Icon, Modal } from "./App"
import type { DemoUser } from "./DemoContext"
import PublicActivityCarousel, {
  type PublicActivity,
} from "./PublicActivityCarousel"
import "./login-modern.css"

type LoginRole = "Admin" | "Peminjam"

const systemFullName = "Sistem Informasi Manajemen Inventaris"

export function GoogleLogo() {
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

export default function LoginPage({
  role,
  onRoleChange,
  passwordVisible,
  onTogglePassword,
  error,
  onSubmit,
  campusLogin,
  onCampusLoginChange,
  users,
  onSelectUser,
  activity,
}: {
  role: LoginRole
  onRoleChange: (role: LoginRole) => void
  passwordVisible: boolean
  onTogglePassword: () => void
  error: string
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  campusLogin: boolean
  onCampusLoginChange: (open: boolean) => void
  users: DemoUser[]
  onSelectUser: (user: DemoUser) => void
  activity: PublicActivity[]
}) {
  const [recoveryOpen, setRecoveryOpen] = useState(false)
  const [recoveryChecked, setRecoveryChecked] = useState(false)

  return (
    <>
      <main className="login-page modern-login">
        <section className="modern-login-visual" aria-label="SIMIN">
          <header className="modern-login-brand">
            <img
              className="modern-login-mark"
              src="/images/ptik-logo.webp"
              alt="Logo Jurusan PTIK"
              width={46}
              height={46}
            />
            <span>
              <strong>SIMIN</strong>
              <small>Universitas Negeri Manado</small>
            </span>
          </header>
          <div className="modern-login-message">
            <span className="modern-login-kicker">
              {systemFullName}
            </span>
            <p className="modern-login-headline font-[700] text-[55px]">
              Kelola aset kampus dengan lebih tertib dan transparan.
            </p>
            <p>
              Temukan peralatan, ajukan peminjaman, dan pantau setiap proses
              dalam satu layanan yang mudah digunakan.
            </p>
            <div
              className="modern-login-benefits"
              aria-label="Keunggulan layanan"
            >
              <span>
                <Icon name="check" size={16} /> Data inventaris terpusat
              </span>
              <span>
                <Icon name="check" size={16} /> Status transaksi terkini
              </span>
            </div>
          </div>
          <div className="modern-login-activity">
            <PublicActivityCarousel entries={activity} />
          </div>
        </section>

        <section className="modern-login-access">
          <div className="modern-login-form-shell">
            <div className="modern-login-mobile-brand">
              <img
                className="modern-login-mark"
                src="/images/ptik-logo.webp"
                alt="Logo Jurusan PTIK"
                width={46}
                height={46}
              />
              <span>
                <strong>SIMIN</strong>
                <small>UNIVERSITAS NEGERI MANADO</small>
                <small>{systemFullName}</small>
              </span>
            </div>
            <div className="modern-login-heading">
              <span>Akses akun</span>
              <h1>Selamat datang kembali</h1>
              <p>
                {role === "Admin"
                  ? "Masuk untuk mengelola inventaris dan memproses pengajuan."
                  : "Masuk untuk mencari inventaris dan memantau peminjaman Anda."}
              </p>
            </div>

            <form onSubmit={onSubmit} className="modern-login-form" noValidate>
              <fieldset className="modern-role-picker">
                <legend>Pilih jenis akses</legend>
                <div>
                  {(["Peminjam", "Admin"] as const).map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={role === item ? "selected" : ""}
                      aria-pressed={role === item}
                      onClick={() => onRoleChange(item)}
                    >
                      <Icon
                        name={item === "Admin" ? "users" : "user"}
                        size={18}
                      />
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label>
                <span>Email institusi</span>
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
                  aria-invalid={!!error}
                  aria-describedby={error ? "login-error" : undefined}
                />
              </label>
              <div className="modern-password-group">
                <label htmlFor="login-password">Kata sandi</label>
                <div className="modern-password-field">
                  <input
                    id="login-password"
                    name="password"
                    required
                    type={passwordVisible ? "text" : "password"}
                    placeholder="Masukkan kata sandi"
                    autoComplete="current-password"
                    aria-invalid={!!error}
                    aria-describedby={error ? "login-error" : undefined}
                  />
                  <button
                    type="button"
                    aria-pressed={passwordVisible}
                    onClick={onTogglePassword}
                  >
                    {passwordVisible ? "Sembunyikan" : "Tampilkan"}
                  </button>
                </div>
                <button
                  type="button"
                  className="modern-recovery-trigger"
                  onClick={() => {
                    setRecoveryChecked(false)
                    setRecoveryOpen(true)
                  }}
                >
                  Lupa kata sandi?
                </button>
              </div>
              {error && (
                <p id="login-error" className="modern-login-error" role="alert">
                  <Icon name="close" size={16} />
                  {error}
                </p>
              )}
              <Button type="submit" icon="arrow">
                {role === "Admin"
                  ? "Masuk ke Portal Admin"
                  : "Masuk ke Portal Peminjam"}
              </Button>
            </form>

            {role === "Peminjam" && (
              <div className="modern-google-access">
                <div>
                  <span>atau masuk lebih cepat</span>
                </div>
                <button type="button" onClick={() => onCampusLoginChange(true)}>
                  <GoogleLogo />
                  <span>Masuk dengan Google</span>
                </button>
              </div>
            )}
            <div className="modern-login-activity modern-login-activity-inline">
              <PublicActivityCarousel entries={activity} />
            </div>
          </div>
          <footer>
            <span>© 2025 PTIK UNIMA</span>
            <span>Inventaris aman, kegiatan lebih lancar.</span>
          </footer>
        </section>
      </main>

      {recoveryOpen && (
        <Modal
          title="Lupa kata sandi?"
          subtitle="Bantuan akses akun SIMIN"
          onClose={() => setRecoveryOpen(false)}
        >
          <form
            className="password-recovery-form"
            onSubmit={(event) => {
              event.preventDefault()
              setRecoveryChecked(true)
            }}
          >
            <p id="recovery-help">
              Masukkan email institusi yang Anda gunakan untuk masuk. Layanan
              ini tidak mengirim tautan pemulihan.
            </p>
            <div className="form-grid">
              <label className="wide">
                Email institusi
                <input
                  type="email"
                  name="recoveryEmail"
                  autoComplete="email"
                  required
                  placeholder="nama@unima.ac.id"
                  aria-describedby="recovery-help"
                  onChange={() => setRecoveryChecked(false)}
                />
              </label>
            </div>
            <div role="status">
              {recoveryChecked && (
                <p className="info-note">
                  Format email sudah benar. Tidak ada email yang dikirim dan
                  kata sandi tidak berubah. Hubungi Administrator PTIK untuk
                  memulihkan akses.
                </p>
              )}
            </div>
            <div className="modal-actions">
              <Button
                variant="secondary"
                onClick={() => setRecoveryOpen(false)}
              >
                Kembali ke Login
              </Button>
              <Button type="submit" icon="arrow">
                Lihat Langkah Pemulihan
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {campusLogin && (
        <Modal
          title="Pilih Akun Google"
          subtitle="Gunakan akun UNIMA yang telah terdaftar"
          onClose={() => onCampusLoginChange(false)}
        >
          <div className="student-modal-body">
            <p>
              Pilih akun yang akan digunakan untuk masuk ke SIMIN.
            </p>
            <div className="campus-profiles">
              {users.map((user) => (
                <button key={user.email} onClick={() => onSelectUser(user)}>
                  <span className="avatar">
                    {user.name
                      .split(" ")
                      .map((name) => name[0])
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
                onClick={() => onCampusLoginChange(false)}
              >
                Kembali
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
