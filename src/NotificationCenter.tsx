import { useId } from "react"
import { Icon, type IconName } from "./App"
import { formatProcessTime } from "./loanTimeline"
import useDismissiblePopup from "./useDismissiblePopup"

export type LoanNotice = {
  id: string
  loanId: string
  title: string
  description: string
  icon: IconName
  time?: string
}

export default function NotificationCenter({
  items,
  read,
  onRead,
  onOpen,
}: {
  items: LoanNotice[]
  read: ReadonlySet<string>
  onRead: (ids: string[]) => void
  onOpen: (id: string) => void
}) {
  const { open, setOpen, anchor, trigger } = useDismissiblePopup()
  const id = useId()
  const unread = items.filter((item) => !read.has(item.id))
  const label = unread.length ? `Notifikasi, ${unread.length} belum dibaca` : "Notifikasi"

  return (
    <div className="notification-center" ref={anchor}>
      <button
        ref={trigger}
        type="button"
        className="icon-btn notification"
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
      >
        <Icon name="bell" size={21} />
        {unread.length > 0 && <span className="notification-count" aria-hidden="true">{unread.length > 99 ? "99+" : unread.length}</span>}
      </button>
      {open && (
        <section className="notification-panel anchored-panel" id={id} aria-label="Notifikasi">
          <header>
            <div>
              <h2>Notifikasi</h2>
              <p role="status">{unread.length ? `${unread.length} belum dibaca` : "Tidak ada notifikasi baru"}</p>
            </div>
            {items.length > 0 && (
              <button className="notification-read-all" type="button" aria-disabled={!unread.length}
                onClick={() => unread.length > 0 && onRead(unread.map((item) => item.id))}>
                Tandai semua dibaca
              </button>
            )}
          </header>
          {items.length ? (
            <ul className="notification-list">
              {items.map((item) => (
                <li key={item.id}>
                  <button type="button" className={read.has(item.id) ? "" : "is-unread"}
                    onClick={() => {
                      onRead([item.id])
                      setOpen(false)
                      trigger.current?.focus()
                      onOpen(item.loanId)
                    }}>
                    <span className="notification-icon"><Icon name={item.icon} size={17} /></span>
                    <span>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                      {item.time && <time dateTime={item.time}>{formatProcessTime(item.time)}</time>}
                      {!read.has(item.id) && <span className="sr-only">Belum dibaca</span>}
                    </span>
                    <Icon name="chevron" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="notification-empty">Pembaruan transaksi akan muncul di sini.</p>}
        </section>
      )}
    </div>
  )
}
