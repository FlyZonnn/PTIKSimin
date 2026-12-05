import type { FormEvent } from "react"
import { Button, Icon } from "./App"

// Arsip tampilan login sebelum penyempurnaan. Komponen ini tidak dirender aplikasi.
export default function LegacyLoginPage({
  role,
  visible,
  error,
  onRoleChange,
  onTogglePassword,
  onSubmit,
  onGoogle,
}: {
  role: "Admin" | "Peminjam"
  visible: boolean
  error: string
  onRoleChange: (role: "Admin" | "Peminjam") => void
  onTogglePassword: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onGoogle: () => void
}) {
  return (
    <div className="portal login-page">
      <section className="login-story">
        <div>
          <span className="login-eyebrow">SISTEM INVENTARIS BARANG</span>
          <h1>Inventaris terkelola.<br />Aktivitas lebih terarah.</h1>
          <p>Temukan peralatan, ajukan peminjaman, dan pantau aktivitas Anda dalam satu tempat.</p>
          <div className="login-feature"><Icon name="box" /><span>Inventaris terpusat</span></div>
          <div className="login-feature"><Icon name="swap" /><span>Pengajuan lebih terarah</span></div>
          <div className="login-feature"><Icon name="check" /><span>Status transaksi transparan</span></div>
        </div>
      </section>
      <section className="login-main">
        <div className="login-card">
          <span className="section-eyebrow">AKSES PTIK INVENTARIS</span>
          <h2>{role === "Admin" ? "Siap mengelola inventaris?" : "Siap meminjam perlengkapan?"}</h2>
          <form onSubmit={onSubmit} className="form-grid">
            <fieldset className="wide role-picker">
              <legend>Pilih jenis akses</legend>
              {(["Peminjam", "Admin"] as const).map((item) => (
                <button type="button" key={item} className={role === item ? "selected" : ""} onClick={() => onRoleChange(item)}>
                  {item}
                </button>
              ))}
            </fieldset>
            <label className="wide">
              Email <span>*</span>
              <input name="identity" type="email" required placeholder={role === "Peminjam" ? "nama@unima.ac.id" : "admin@unima.ac.id"} />
            </label>
            <label className="wide">
              Kata sandi <span>*</span>
              <div className="password-field">
                <input name="password" required type={visible ? "text" : "password"} placeholder="Masukkan kata sandi" />
                <button type="button" onClick={onTogglePassword}>{visible ? "Sembunyikan" : "Tampilkan"}</button>
              </div>
            </label>
            {error && <p className="form-error wide" role="alert">{error}</p>}
            <div className="wide"><Button type="submit" icon="arrow">Masuk ke Portal {role}</Button></div>
          </form>
          {role === "Peminjam" && <button type="button" className="google-signin-button" onClick={onGoogle}>Masuk dengan Google</button>}
        </div>
      </section>
    </div>
  )
}
