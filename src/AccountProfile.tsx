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
  fields,
  note,
  showSessionState = true,
  actions,
  children,
  onLogout,
}: {
  name: string
  email: string
  role: string
  fields: ProfileField[]
  note?: string
  showSessionState?: boolean
  actions?: ReactNode
  children?: ReactNode
  onLogout: () => void
}) {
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
              <Icon name="user" size={17} />
              Akun PTIK
            </span>
          </div>
          <div className="account-profile-body">
            <div className="person-avatar">
              <Icon name="user" size={42} />
            </div>
            <h2>{name}</h2>
            <p>{email}</p>
            <span className="badge badge-dipinjam">{role}</span>
            <div className="profile-separator" />
            <span className="section-kicker">PTIK INVENTARIS</span>
            <p>Universitas Negeri Manado</p>
            {showSessionState && (
              <span className="profile-session-state">
                <i />
                Sesi demo aktif
              </span>
            )}
          </div>
        </section>
        <section
          className="panel account-details-card"
          aria-label="Informasi akun"
        >
          <div className="panel-head">
            <div>
              <h2>Informasi Akun</h2>
              <p>Data profil yang terhubung dengan sesi Anda.</p>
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
            {note && (
              <div className="info-note profile-note">
                <Icon name="check" />
                <span>{note}</span>
              </div>
            )}
            <div className="account-logout">
              <div>
                <h3>Akhiri sesi</h3>
                <p>Keluar dengan aman dan kembali ke halaman login.</p>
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
  return (
    <button
      type="button"
      className="user account-trigger"
      aria-label="Buka Profil Saya"
      title="Profil Saya"
      onClick={onClick}
    >
      <span className="avatar">
        <Icon name="user" size={22} />
      </span>
      <span className="account-trigger-text">
        <strong>{name}</strong>
        <small>{detail}</small>
      </span>
      <Icon name="chevron" size={16} />
    </button>
  )
}
