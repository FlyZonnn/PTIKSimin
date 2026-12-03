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

const ROTATION_INTERVAL_MS = 5000

export default function PublicActivityCarousel({
  entries,
}: {
  entries: PublicActivity[]
}) {
  const [page, setPage] = useState(0)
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
    if (hovered || focused || hidden || reducedMotion) return
    const timer = window.setTimeout(
      () => setPage((current) => 1 - current),
      ROTATION_INTERVAL_MS,
    )
    return () => window.clearTimeout(timer)
  }, [page, hovered, focused, hidden, reducedMotion])

  return (
    <section
      className="public-activity activity-carousel"
      aria-label="Transparansi peminjaman aktif"
      aria-roledescription="karusel"
      tabIndex={reducedMotion ? undefined : 0}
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
            aria-hidden={!reducedMotion && page !== group}
            inert={!reducedMotion && page !== group}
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
          {reducedMotion ? "1–6" : `${page * 3 + 1}–${page * 3 + 3}`} dari 6
          peminjam
        </span>
      </div>
    </section>
  )
}
