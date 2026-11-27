import { useId, useRef, useState } from "react"
import { Icon, type IconName } from "./App"

type StatusOption = {
  value: string
  icon: IconName
}

const statuses: StatusOption[] = [
  { value: "Semua", icon: "grid" },
  { value: "Menunggu Persetujuan", icon: "history" },
  { value: "Menunggu Penyerahan", icon: "box" },
  { value: "Sedang Dipinjam", icon: "swap" },
  { value: "Menunggu Verifikasi Pengembalian", icon: "return" },
  { value: "Terlambat", icon: "bell" },
  { value: "Selesai", icon: "check" },
  { value: "Ditolak", icon: "close" },
]

export default function LoanStatusFilter({
  loans,
  value,
  onChange,
  history = false,
}: {
  loans: ReadonlyArray<{ status: string }>
  value: string
  onChange: (value: string) => void
  history?: boolean
}) {
  const [expanded, setExpanded] = useState(false)
  const optionsId = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const options = statuses.filter(
    (option) =>
      !history || ["Semua", "Selesai", "Ditolak"].includes(option.value),
  )
  const count = (status: string) =>
    status === "Semua"
      ? loans.length
      : loans.filter((loan) => loan.status === status).length
  const selected =
    options.find((option) => option.value === value) || options[0]
  const choose = (status: string) => {
    onChange(status)
    setExpanded(false)
    if (window.matchMedia("(max-width: 599px)").matches) {
      requestAnimationFrame(() => {
        toggle.current?.focus({ preventScroll: true })
        toggle.current?.scrollIntoView({ block: "nearest", behavior: "auto" })
      })
    }
  }
  return (
    <section
      className={`loan-status-filter ${expanded ? "is-expanded" : ""}`}
      aria-label="Filter status peminjaman"
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          expanded &&
          window.matchMedia("(max-width: 599px)").matches
        ) {
          event.preventDefault()
          setExpanded(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="loan-filter-heading">
        <span className="loan-filter-heading-icon">
          <Icon name="swap" size={22} />
        </span>
        <div>
          <h2>Filter status</h2>
          <p>Pilih tahapan untuk melihat proses pengajuan Anda.</p>
        </div>
      </div>
      <button
        ref={toggle}
        type="button"
        className="loan-status-toggle"
        aria-expanded={expanded}
        aria-controls={optionsId}
        onClick={() => setExpanded((current) => !current)}
      >
        <span className="loan-filter-symbol">
          <Icon name={selected.icon} size={22} />
        </span>
        <span className="loan-status-toggle-text">
          <small>Status dipilih</small>
          <strong>{selected.value}</strong>
        </span>
        <Icon name="chevron" size={20} />
      </button>
      <div
        id={optionsId}
        className="loan-status-options"
        role="group"
        aria-label="Pilihan status transaksi"
      >
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            className={`loan-status-option ${
              value === option.value ? "is-active" : ""
            }`}
            aria-pressed={value === option.value}
            aria-label={`${option.value}: ${count(option.value)} transaksi`}
            onClick={() => choose(option.value)}
          >
            <span className="loan-filter-symbol">
              <Icon name={option.icon} size={20} />
            </span>
            <span className="loan-status-label">{option.value}</span>
            <span className="loan-status-count" aria-hidden="true">
              {count(option.value)}
            </span>
          </button>
        ))}
      </div>
      <p className="loan-filter-result" role="status">
        <span />
        Menampilkan <strong>{count(value)}</strong> dari {loans.length}{" "}
        transaksi
      </p>
    </section>
  )
}
