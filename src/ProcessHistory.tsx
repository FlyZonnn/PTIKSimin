import type { ProcessEvent } from "./App"
import Pagination, { usePagination } from "./Pagination"

export default function ProcessHistory({
  events = [],
  formatTime = (time) => time,
}: {
  events?: ProcessEvent[]
  formatTime?: (time: string) => string
}) {
  const historyPage = usePagination(events)

  return (
    <div className="process-history">
      <h3>Riwayat Proses</h3>
      <div {...historyPage.listProps}>
        {historyPage.items.map((event, index) => (
          <article key={historyPage.controls.offset + index}>
            <span className="history-dot" />
            <div>
              <strong>{event.status}</strong>
              <small>{formatTime(event.time)}</small>
              <p>{event.note}</p>
            </div>
          </article>
        ))}
      </div>
      <Pagination
        controls={historyPage.controls}
        label="riwayat proses"
        unit="aktivitas"
        compact
      />
    </div>
  )
}
