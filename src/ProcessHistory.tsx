import { Icon } from "./App"
import { buildTimeline, formatProcessTime, type LoanStatus, type ProcessEvent } from "./loanTimeline"
import Pagination, { usePagination } from "./Pagination"

const stateLabels = {
  done: "Tercapai",
  current: "Tahap saat ini",
  pending: "Belum berlangsung",
  skipped: "Tidak dilanjutkan",
}

export default function ProcessHistory({
  status,
  events = [],
}: {
  status: LoanStatus
  events?: ProcessEvent[]
}) {
  const historyPage = usePagination(buildTimeline(status, events))

  return (
    <div className="process-history">
      <h3>Riwayat Proses</h3>
      <p>Waktu dicantumkan sesuai catatan transaksi.</p>
      <div {...historyPage.listProps}>
        <ol className="timeline-list" start={historyPage.controls.offset + 1} aria-label="Tahapan transaksi">
          {historyPage.items.map((entry, index) => (
            <li
              key={historyPage.controls.offset + index}
              className={`timeline-entry is-${entry.state}`}
              aria-current={entry.state === "current" ? "step" : undefined}
            >
              <span className="timeline-marker" aria-hidden="true">
                {entry.state === "done" && <Icon name="check" size={13} />}
              </span>
              <div>
                <strong>{entry.title || entry.phase}</strong>
                <span className="timeline-state">{stateLabels[entry.state]}</span>
                {entry.time ? (
                  <time dateTime={entry.time}>{formatProcessTime(entry.time)}</time>
                ) : entry.state === "done" ? (
                  <small>Tanggal dan jam tidak tercatat</small>
                ) : null}
                {entry.note && <p>{entry.note}</p>}
              </div>
            </li>
          ))}
        </ol>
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
