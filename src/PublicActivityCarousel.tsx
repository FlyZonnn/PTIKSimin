export type PublicActivity = {
  borrower: string
  identity: string
  item: string
  code: string
  due: string
  status: "Dipinjam" | "Terlambat"
}

// Data awal melengkapi transaksi aktif saat daftar belum mencapai enam peminjam.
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
  const activities = [...entries, ...examples]
    .filter(
      (entry, index, list) =>
        list.findIndex((candidate) => candidate.identity === entry.identity) ===
        index,
    )
    .slice(0, 2)

  return (
    <section
      className="public-activity activity-carousel"
      aria-label="Transparansi peminjaman aktif"
    >
      <div className="public-activity-head">
        <div>
          <span className="live-indicator" />
          <strong>Transparansi Peminjaman</strong>
        </div>
        <small>2 PEMINJAM AKTIF</small>
      </div>
      <div className="activity-list">
        {activities.map((activity) => (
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
      <div className="activity-controls">
        <span>2 peminjam aktif ditampilkan</span>
      </div>
    </section>
  )
}
