import type { ReactNode } from "react"
import { Button, Icon, PageTitle } from "./App"

type ProfileField = {
  label: string
  value: string
}

export default function AccountProfile({
  name,
  email,
  role,
  loginMethod = "Email dan kata sandi",
  fields,
  note,
  actions,
  children,
  onLogout,
}: {
  name: string
  email: string
  role: string
  loginMethod?: string
  fields: ProfileField[]
  note?: string
  actions?: ReactNode
  children?: ReactNode
  onLogout: () => void
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  return (
    <>
      <PageTitle
        eyebrow="AKUN SAYA"
        title="Profil Saya"
        subtitle="Identitas dan informasi akun Anda di PTIK INVENTARIS."
        actions={actions}
      />
      <div className="account-profile-layout">
        <section
          className="panel account-profile-card"
          aria-label="Identitas akun"
        >
          <div className="profile-cover">
            <span className="profile-cover-label">
              <Icon name="check" size={17} />
              Akun terverifikasi
            </span>
          </div>
          <div className="account-profile-body">
            <div className="person-avatar">
              <strong aria-label={`Inisial ${name}`}>{initials}</strong>
              <span className="profile-verified-mark" title="Akun terverifikasi">
                <Icon name="check" size={13} />
              </span>
            </div>
            <h2>{name}</h2>
            <p>{email}</p>
            <span className="badge badge-dipinjam">{role}</span>
            <div className="profile-separator" />
            <div className="profile-facts">
              <div>
                <span>Status akun</span>
                <strong><i /> Aktif</strong>
              </div>
              <div>
                <span>Metode masuk</span>
                <strong>{loginMethod}</strong>
              </div>
            </div>
          </div>
        </section>
        <section
          className="panel account-details-card"
          aria-label="Informasi akun"
        >
          <div className="panel-head">
            <div>
              <h2>Informasi Akun</h2>
              <p>Identitas resmi yang digunakan dalam layanan inventaris.</p>
            </div>
            <span className="profile-section-icon">
              <Icon name="user" size={23} />
            </span>
          </div>
          <div className="account-details-body">
            <dl className="detail-list">
              {fields.map((field) => (
                <div key={field.label}>
                  <dt>{field.label}</dt>
                  <dd>{field.value}</dd>
                </div>
              ))}
            </dl>
            {children}
            <section className="account-security" aria-label="Keamanan akun">
              <span className="profile-section-icon">
                <Icon name="check" size={21} />
              </span>
              <div>
                <h3>Keamanan akun</h3>
                <p>
                  Email telah terverifikasi. Perubahan identitas utama dikelola
                  oleh Administrator PTIK.
                </p>
              </div>
            </section>
            {note && (
              <div className="info-note profile-note">
                <Icon name="check" />
                <span>{note}</span>
              </div>
            )}
            <div className="account-logout">
              <div>
                <h3>Keluar dari akun</h3>
                <p>Akhiri akses pada perangkat ini dan kembali ke halaman login.</p>
              </div>
              <Button variant="danger" icon="logout" onClick={onLogout}>
                Keluar
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export function ProfileTrigger({
  name,
  detail,
  onClick,
}: {
  name: string
  detail: string
  onClick: () => void
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  return (
    <button
      type="button"
      className="user account-trigger"
      aria-label="Buka Profil Saya"
      title="Profil Saya"
      onClick={onClick}
    >
      <span className="avatar account-initials" aria-hidden="true">
        {initials}
      </span>
      <span className="account-trigger-text">
        <strong>{name}</strong>
        <small>{detail}</small>
      </span>
      <Icon name="chevron" size={16} />
    </button>
  )
}
