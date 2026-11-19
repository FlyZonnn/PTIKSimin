import { useEffect, useState } from "react"

export type PublicActivity = {
  borrower: string
  identity: string
  item: string
  code: string
  due: string
  status: "Dipinjam" | "Terlambat"
}

// Contoh publik melengkapi transaksi aktual, tanpa mengubah stok atau pengajuan.
const examples: PublicActivity[] = [
  {
    borrower: "Dimas Pratama",
    identity: "K3522019",
    item: "Laptop ASUS Vivobook",
    code: "INV-LPT-004",
    due: "21 Jun 2025",
    status: "Dipinjam",
  },
  {
    borrower: "Salsabila Putri",
    identity: "K3522042",
    item: "Kamera Canon EOS 200D",
    code: "INV-CAM-003",
    due: "15 Jun 2025",
    status: "Terlambat",
  },
  {
    borrower: "Fajar Ramadhan",
    identity: "K3522074",
    item: "Proyektor Epson EB-X06",
    code: "INV-PRJ-005",
    due: "24 Jun 2025",
    status: "Dipinjam",
  },
  {
    borrower: "Aulia Rahma",
    identity: "K3522083",
    item: "Wireless Microphone",
    code: "INV-AUD-006",
    due: "23 Jun 2025",
    status: "Dipinjam",
  },
  {
    borrower: "Dr. Budi Santoso",
    identity: "198402102015041",
    item: "Laptop Lenovo ThinkPad",
    code: "INV-LPT-007",
    due: "14 Jun 2025",
    status: "Terlambat",
  },
  {
    borrower: "Kevin Mandagi",
    identity: "K3522091",
    item: "iPad Air",
    code: "INV-TAB-009",
    due: "25 Jun 2025",
    status: "Dipinjam",
  },
]

export default function PublicActivityCarousel({
  entries,
}: {
  entries: PublicActivity[]
}) {
  const [page, setPage] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(document.hidden)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const activities = [...entries, ...examples]
    .filter(
      (entry, index, list) =>
        list.findIndex((candidate) => candidate.identity === entry.identity) ===
        index,
    )
    .slice(0, 6)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const motionChanged = () => setReducedMotion(media.matches)
    const visibilityChanged = () => setHidden(document.hidden)
    media.addEventListener("change", motionChanged)
    document.addEventListener("visibilitychange", visibilityChanged)
    return () => {
      media.removeEventListener("change", motionChanged)
      document.removeEventListener("visibilitychange", visibilityChanged)
    }
  }, [])

  useEffect(() => {
    if (paused || hovered || focused || hidden || reducedMotion) return
    const timer = window.setTimeout(
      () => setPage((current) => 1 - current),
      8000,
    )
    return () => window.clearTimeout(timer)
  }, [page, paused, hovered, focused, hidden, reducedMotion])

  return (
    <section
      className="public-activity activity-carousel"
      aria-label="Transparansi peminjaman aktif"
      aria-roledescription="karusel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false)
      }}
    >
      <div className="public-activity-head">
        <div>
          <span className="live-indicator" />
          <strong>Transparansi Peminjaman</strong>
        </div>
        <small>DATA SIMULASI · 6 PEMINJAM</small>
      </div>
      <div className="activity-viewport" aria-live="off">
        {[0, 1].map((group) => (
          <div
            key={group}
            className={`activity-list activity-slide ${
              page === group ? "is-active" : ""
            }`}
            aria-hidden={page !== group}
            inert={page !== group}
            role="group"
            aria-roledescription="slide"
            aria-label={`Kelompok ${group + 1} dari 2`}
          >
            {activities.slice(group * 3, group * 3 + 3).map((activity) => (
              <article className="public-loan" key={activity.identity}>
                <div className="public-avatar">
                  {activity.borrower
                    .split(" ")
                    .slice(0, 2)
                    .map((name) => name[0])
                    .join("")}
                </div>
                <div className="public-loan-main">
                  <strong>{activity.borrower}</strong>
                  <span>
                    {activity.item} · {activity.code}
                  </span>
                </div>
                <div className="public-loan-status">
                  <span
                    className={`public-status ${
                      activity.status === "Terlambat" ? "late" : "active"
                    }`}
                  >
                    {activity.status}
                  </span>
                  <small>
                    {activity.status === "Terlambat"
                      ? "Seharusnya kembali"
                      : "Kembali"}{" "}
                    {activity.due}
                  </small>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
      <div className="activity-controls">
        <span>
          {page * 3 + 1}–{page * 3 + 3} dari 6 peminjam
        </span>
        <div
          className="activity-pagination"
          role="group"
          aria-label="Kontrol transparansi peminjaman"
        >
          {[0, 1].map((group) => (
            <button
              key={group}
              type="button"
              className={`activity-page ${page === group ? "is-active" : ""}`}
              aria-label={`Tampilkan peminjam ${group * 3 + 1} sampai ${group * 3 + 3}`}
              aria-pressed={page === group}
              onClick={() => setPage(group)}
            >
              <span />
            </button>
          ))}
          <button
            type="button"
            className="activity-pause"
            aria-label={
              paused
                ? "Lanjutkan pergantian otomatis"
                : "Jeda pergantian otomatis"
            }
            title={
              paused
                ? "Lanjutkan pergantian otomatis"
                : "Jeda pergantian otomatis"
            }
            aria-pressed={paused}
            onClick={() => setPaused((current) => !current)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              {paused ? (
                <path d="m8 4 12 8-12 8z" />
              ) : (
                <>
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      <p>
        Tenggat terdekat per peminjam. Daftar berganti setiap 8 detik dan
        berhenti sementara saat diarahkan atau digunakan. Transaksi akun
        mengikuti data pengajuan; peminjam lain dilengkapi contoh demo.
      </p>
    </section>
  )
}
