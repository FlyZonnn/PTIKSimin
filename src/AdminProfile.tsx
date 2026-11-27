import { useState, type FormEvent } from "react"
import { Button, Modal } from "./App"
import AccountProfile from "./AccountProfile"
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
      <AccountProfile
        name={adminAccount.name}
        email={adminAccount.email}
        role={role}
        fields={[
          { label: "Nama lengkap", value: adminAccount.name },
          { label: "Username", value: adminAccount.username },
          { label: "Email", value: adminAccount.email },
          { label: "Role / hak akses", value: role },
          { label: "Lingkungan", value: "Prototipe frontend · data demo" },
        ]}
        note="Perubahan nama dan username hanya berlaku dalam memori prototipe. Email dan kata sandi login tidak diubah."
        onLogout={onLogout}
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
      >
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
      </AccountProfile>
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
