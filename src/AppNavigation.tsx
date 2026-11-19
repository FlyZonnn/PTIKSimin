import { useEffect, useState } from "react"
import { Button, Icon, Modal, type IconName } from "./App"

export type NavigationItem = {
  key: string
  label: string
  icon: IconName
  account?: boolean
  count?: number
}

export default function AppNavigation({
  role,
  entries,
  primaryKeys,
  active,
  onNavigate,
  onLogout,
  onHelp,
}: {
  role: "Admin" | "Peminjam"
  entries: NavigationItem[]
  primaryKeys: string[]
  active: string
  onNavigate: (key: string) => void
  onLogout: () => void
  onHelp?: () => void
}) {
  const [moreOpen, setMoreOpen] = useState(false)
  const primary = primaryKeys
    .map((key) => entries.find((entry) => entry.key === key)!)
    .filter(Boolean)
  const secondary = entries.filter((entry) => !primaryKeys.includes(entry.key))
  const go = (key: string) => {
    setMoreOpen(false)
    onNavigate(key)
  }
  const exit = () => {
    setMoreOpen(false)
    onLogout()
  }
  return (
    <>
      <aside className="sidebar">
        <div className="brand">
          <div>
            <strong>Portal {role}</strong>
            <span>
              {role === "Admin"
                ? "Pengelolaan inventaris"
                : "Layanan mahasiswa & dosen"}
            </span>
          </div>
        </div>
        <nav className="desktop-navigation" aria-label={`Navigasi ${role}`}>
          <span className="nav-label">MENU UTAMA</span>
          {entries.map((entry) => (
            <div key={entry.key}>
              {entry.account && (
                <span className="nav-label account-label">AKUN</span>
              )}
              <button
                type="button"
                className={active === entry.key ? "active" : ""}
                aria-current={active === entry.key ? "page" : undefined}
                onClick={() => go(entry.key)}
              >
                <Icon name={entry.icon} />
                <span>{entry.label}</span>
                {!!entry.count && (
                  <span className="nav-count">{entry.count}</span>
                )}
              </button>
            </div>
          ))}
          <button type="button" className="logout-link" onClick={exit}>
            <Icon name="logout" />
            <span>Keluar</span>
          </button>
        </nav>
        <div className="sidebar-foot">
          <div className="help">
            <strong>
              {role === "Admin" ? "Butuh bantuan?" : "Alur peminjaman"}
            </strong>
            <span>
              {role === "Admin"
                ? "Kelola barang dan pengguna dari satu tempat."
                : "Ajukan → Persetujuan → Penyerahan → Pengembalian"}
            </span>
            {onHelp && (
              <button onClick={onHelp}>
                Panduan singkat <Icon name="arrow" size={14} />
              </button>
            )}
          </div>
          <div className="version">PTIK UNIMA</div>
        </div>
      </aside>
      <nav className="bottom-navigation" aria-label={`Navigasi bawah ${role}`}>
        <div>
          {primary.map((entry) => (
            <button
              key={entry.key}
              type="button"
              aria-label={entry.label}
              title={entry.label}
              aria-current={active === entry.key ? "page" : undefined}
              className={active === entry.key ? "active" : ""}
              onClick={() => go(entry.key)}
            >
              <Icon name={entry.icon} size={24} />
              {!!entry.count && <span className="bottom-dot" />}
            </button>
          ))}
          <button
            type="button"
            className={!primaryKeys.includes(active) ? "active" : ""}
            aria-current={!primaryKeys.includes(active) ? "page" : undefined}
            aria-label="Menu lainnya"
            title="Menu lainnya"
            aria-haspopup="dialog"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen(true)}
          >
            <Icon name="more" size={24} />
          </button>
        </div>
      </nav>
      {moreOpen && (
        <Modal
          title="Menu Lainnya"
          subtitle={`Portal ${role} · navigasi dan akun`}
          onClose={() => setMoreOpen(false)}
        >
          <div className="student-modal-body">
            <div className="more-menu">
              {secondary.map((entry) => (
                <button
                  key={entry.key}
                  aria-current={active === entry.key ? "page" : undefined}
                  className={active === entry.key ? "active" : ""}
                  onClick={() => go(entry.key)}
                >
                  <Icon name={entry.icon} size={22} />
                  <span>{entry.label}</span>
                  <Icon name="chevron" />
                </button>
              ))}
              <button className="danger-text" onClick={exit}>
                <Icon name="logout" size={22} />
                <span>Keluar</span>
                <Icon name="chevron" />
              </button>
            </div>
            <div className="modal-actions">
              <Button variant="secondary" onClick={() => setMoreOpen(false)}>
                Tutup
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}

export function usePageScroll(page: string) {
  useEffect(() => {
    document
      .querySelector(".app main")
      ?.scrollTo({ top: 0, behavior: "instant" })
  }, [page])
}
