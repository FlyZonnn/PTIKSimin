const stages = [
  "Pengajuan dikirim",
  "Keputusan pengajuan",
  "Persiapan penyerahan",
  "Penyerahan barang",
  "Masa peminjaman",
  "Pengajuan pengembalian",
  "Pemeriksaan kondisi",
  "Peminjaman selesai",
] as const

type Phase = (typeof stages)[number]

export type LoanStatus =
  | "Menunggu Persetujuan"
  | "Menunggu Penyerahan"
  | "Sedang Dipinjam"
  | "Menunggu Verifikasi Pengembalian"
  | "Terlambat"
  | "Selesai"
  | "Ditolak"

export type ProcessEvent = {
  phase: Phase
  title?: string
  note?: string
  time?: string
}

const currentPhases: Record<LoanStatus, Phase> = {
  "Menunggu Persetujuan": "Keputusan pengajuan",
  "Menunggu Penyerahan": "Persiapan penyerahan",
  "Sedang Dipinjam": "Masa peminjaman",
  "Menunggu Verifikasi Pengembalian": "Pemeriksaan kondisi",
  Terlambat: "Masa peminjaman",
  Ditolak: "Keputusan pengajuan",
  Selesai: "Peminjaman selesai",
}

const dateOptions = { timeZone: "Asia/Makassar" } as const
const dateFormatter = new Intl.DateTimeFormat("id-ID", { ...dateOptions, dateStyle: "medium" })
const clockFormatter = new Intl.DateTimeFormat("id-ID", { ...dateOptions, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })

export function campusDate(time = new Date().toISOString()) {
  return new Intl.DateTimeFormat("sv-SE", { ...dateOptions, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(time))
}

export function formatProcessTime(time: string) {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(time)
  const value = new Date(time)
  return dateOnly
    ? `${dateFormatter.format(value)} · Jam tidak tercatat`
    : `${dateFormatter.format(value)} · ${clockFormatter.format(value)} WITA`
}

export function recordTransition(
  status: LoanStatus,
  time: string,
  note: string,
  previous?: LoanStatus,
): ProcessEvent[] {
  switch (status) {
    case "Menunggu Persetujuan":
      return [{ phase: "Pengajuan dikirim", note, time }]
    case "Ditolak":
      return [{ phase: "Keputusan pengajuan", title: "Pengajuan ditolak", note, time }]
    case "Menunggu Penyerahan":
      return [
        { phase: "Keputusan pengajuan", title: "Pengajuan disetujui", note, time },
        { phase: "Persiapan penyerahan", title: "Menunggu penyerahan barang", time },
      ]
    case "Sedang Dipinjam":
    case "Terlambat":
      return previous === "Menunggu Verifikasi Pengembalian"
        ? [
            { phase: "Pemeriksaan kondisi", title: "Pengembalian perlu diperbaiki", note, time },
            { phase: "Masa peminjaman", title: "Peminjaman dibuka kembali", time },
          ]
        : [
            { phase: "Penyerahan barang", title: "Barang diserahkan", note, time },
            { phase: "Masa peminjaman", title: "Sedang dipinjam", time },
          ]
    case "Menunggu Verifikasi Pengembalian":
      return [{ phase: "Pengajuan pengembalian", title: "Pengembalian diajukan", note, time }]
    case "Selesai":
      return [
        { phase: "Pemeriksaan kondisi", title: "Kondisi barang diverifikasi", note, time },
        { phase: "Peminjaman selesai", time },
      ]
  }
}

type TimelineRow = ProcessEvent & { state: "done" | "current" | "pending" | "skipped" }

export function buildTimeline(status: LoanStatus, events: ProcessEvent[]): TimelineRow[] {
  const current = currentPhases[status]
  const currentIndex = stages.indexOf(current)
  const finished = status === "Selesai" || status === "Ditolak"
  const rows: TimelineRow[] = events.map((event) => ({ ...event, state: "done" }))
  const last = rows.at(-1)

  for (const [index, phase] of stages.entries()) {
    const recorded = events.some((event) => event.phase === phase)
    if (index < currentIndex && !recorded) {
      const after = rows.findIndex((row) => stages.indexOf(row.phase) > index)
      rows.splice(after < 0 ? rows.length : after, 0, { phase, state: "done" })
    } else if (index === currentIndex) {
      if (last?.phase === current) {
        if (!finished) last.state = "current"
      } else {
        rows.push({ phase, state: finished ? "done" : "current" })
      }
    } else if (index > currentIndex) {
      rows.push({ phase, state: status === "Ditolak" ? "skipped" : "pending" })
    }
  }
  return rows
}
