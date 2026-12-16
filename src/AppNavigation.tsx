import { useEffect, useId } from "react"
import { Icon, type IconName } from "./App"
import useDismissiblePopup from "./useDismissiblePopup"

export type NavigationItem = {
  key: string
  label: string
  icon: IconName
  keywords?: string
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
}: {
  role: "Admin" | "Peminjam"
  entries: NavigationItem[]
  primaryKeys: string[]
  active: string
  onNavigate: (key: string) => void
  onLogout: () => void
}) {
  const { open: moreOpen, setOpen: setMoreOpen, anchor, trigger } = useDismissiblePopup()
  const moreId = useId()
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
          <div className="version">SIMIN · PTIK UNIMA</div>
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
          <div className="more-anchor" ref={anchor}>
            <button
              ref={trigger}
              type="button"
              className={!primaryKeys.includes(active) ? "active" : ""}
              aria-label="Menu lainnya"
              title="Menu lainnya"
              aria-expanded={moreOpen}
              aria-controls={moreOpen ? moreId : undefined}
              onClick={() => setMoreOpen(!moreOpen)}
            >
              <Icon name="more" size={24} />
            </button>
            {moreOpen && (
              <div className="more-menu anchored-panel" id={moreId} role="group" aria-label="Menu lainnya">
                <strong className="more-menu-label">Menu lainnya</strong>
                {secondary.map((entry) => (
                  <button
                    key={entry.key}
                    type="button"
                    aria-current={active === entry.key ? "page" : undefined}
                    onClick={() => {
                      trigger.current?.focus()
                      go(entry.key)
                    }}
                  >
                    <Icon name={entry.icon} size={18} />
                    <span>{entry.label}</span>
                  </button>
                ))}
                <button type="button" className="danger-text" onClick={() => {
                  trigger.current?.focus()
                  exit()
                }}>
                  <Icon name="logout" size={18} />
                  <span>Keluar</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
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
