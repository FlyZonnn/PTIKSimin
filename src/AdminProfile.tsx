import { useState, type FormEvent } from "react"
import { Button, Icon, Modal, PageTitle } from "./App"
import { useDemo } from "./DemoContext"

export default function AdminProfile({
  role,
  onRoleChange,
  onLogout,
  notify,
}: {
  role: string
  onRoleChange: (value: string) => void
  onLogout: () => void
  notify: (message: string) => void
}) {
  const { adminAccount, setAdminAccount } = useDemo()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(adminAccount.name)
  const [username, setUsername] = useState(adminAccount.username)
  const [error, setError] = useState("")
  const save = (event: FormEvent) => {
    event.preventDefault()
    if (
      name.trim().length < 2 ||
      !/^[a-zA-Z0-9._-]{3,32}$/.test(username.trim())
    ) {
      setError(
        "Nama minimal 2 karakter. Username 3–32 karakter: huruf, angka, titik, garis bawah, atau tanda hubung.",
      )
      return
    }
    setAdminAccount((current) => ({
      ...current,
      name: name.trim(),
      username: username.trim(),
    }))
    setEditing(false)
    notify("Profil admin berhasil diperbarui pada sesi demo.")
  }
  return (
    <>
      <PageTitle
        eyebrow="AKUN SAYA"
        title="Profil Saya"
        subtitle="Informasi akun yang digunakan pada sesi admin saat ini."
        actions={
          <Button
            variant="secondary"
            onClick={() => {
              setName(adminAccount.name)
              setUsername(adminAccount.username)
              setError("")
              setEditing(true)
            }}
          >
            Edit Profil
          </Button>
        }
      />
      <div className="admin-profile-layout">
        <section className="panel account-profile-card">
          <div className="profile-cover" />
          <div className="account-profile-body">
            <div className="person-avatar">
              <Icon name="user" size={42} />
            </div>
            <h2>{adminAccount.name}</h2>
            <p>{adminAccount.email}</p>
            <span className="badge badge-dipinjam">{role}</span>
            <div className="profile-separator" />
            <span className="section-kicker">PTIK INVENTARIS</span>
            <p>Universitas Negeri Manado</p>
          </div>
        </section>
        <section className="panel account-details-card">
          <div className="panel-head">
            <div>
              <h2>Detail akun</h2>
              <p>Identitas profil dan tampilan hak akses.</p>
            </div>
            <Icon name="user" size={24} />
          </div>
          <div className="account-details-body">
            <dl className="detail-list">
              {[
                ["Nama lengkap", adminAccount.name],
                ["Username", adminAccount.username],
                ["Email", adminAccount.email],
                ["Role / hak akses", role],
                ["Lingkungan", "Prototipe frontend · data demo"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <label className="role-setting">
              Tampilan peran demo
              <select
                aria-label="Pilih peran"
                value={role}
                onChange={(event) => onRoleChange(event.target.value)}
              >
                <option>Administrator</option>
                <option>Petugas</option>
              </select>
              <span>
                Pilihan peran demo yang sudah tersedia; tidak mengubah akun atau
                autentikasi.
              </span>
            </label>
            <div className="info-note">
              <Icon name="check" />
              Perubahan nama dan username hanya berlaku dalam memori prototipe.
              Email dan kata sandi login tidak diubah.
            </div>
            <div className="account-logout">
              <div>
                <h3>Akhiri sesi admin</h3>
                <p>Anda akan kembali ke halaman login.</p>
              </div>
              <Button variant="danger" icon="logout" onClick={onLogout}>
                Keluar
              </Button>
            </div>
          </div>
        </section>
      </div>
      {editing && (
        <Modal
          title="Edit Profil Admin"
          subtitle="Perubahan profil demo · tidak mengubah kredensial login"
          onClose={() => setEditing(false)}
        >
          <form onSubmit={save} noValidate>
            <div className="form-grid">
              <label className="wide">
                Nama lengkap <span>*</span>
                <input
                  name="adminName"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                />
              </label>
              <label className="wide">
                Username <span>*</span>
                <input
                  name="adminUsername"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  autoComplete="username"
                />
              </label>
              <label className="wide">
                Email login
                <input readOnly value={adminAccount.email} type="email" />
              </label>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <div className="modal-actions">
              <Button variant="secondary" onClick={() => setEditing(false)}>
                Batal
              </Button>
              <Button icon="check" type="submit">
                Simpan Perubahan
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
