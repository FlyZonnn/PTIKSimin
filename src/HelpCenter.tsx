import { useState, type FormEvent } from "react"
import { Button, Icon, PageTitle } from "./App"
import "./help-center.css"

const borrowerTopics = ["Peminjaman", "Pengembalian", "Barang atau label QR", "Akun atau akses", "Aduan lainnya"]

const borrowerGuides = [
  ["Di mana saya melihat status pengajuan?", "Buka Peminjaman Saya, pilih transaksi, lalu lihat Riwayat Proses. Periksa notifikasi untuk pembaruan dari Admin."],
  ["Apa yang harus dilakukan jika barang belum tersedia?", "Periksa status barang di Cari Inventaris. Untuk mengajukan peminjaman, pilih unit lain dengan status Tersedia."],
  ["Bagaimana cara mengajukan pengembalian?", "Buka detail transaksi yang sedang dipinjam, pilih Ajukan Pengembalian, lalu isi kondisi, keterangan, dan unggah foto barang. Tunggu verifikasi dari Admin."],
]

const adminGuides = [
  {
    id: "inventory", title: "Kelola inventaris dan label QR", action: "Buka Data Inventaris",
    steps: ["Tambahkan barang atau cari unit yang akan diperbarui berdasarkan nama atau kode.", "Periksa kategori, lokasi, kondisi, dan status sebelum menyimpan.", "Buka aksi QR pada unit untuk melihat atau mengunduh labelnya."],
  },
  {
    id: "verify", title: "Tinjau pengajuan peminjaman", action: "Buka Antrean Verifikasi",
    steps: ["Pilih pengajuan dari tab Menunggu Verifikasi dan buka Tinjau Transaksi.", "Periksa identitas, periode, keperluan, dan foto sebelum menerima atau menolak pengajuan.", "Setelah barang diserahkan, buka transaksi aktif dan pilih Catat Penyerahan Barang."],
  },
  {
    id: "return", title: "Verifikasi pengembalian", action: "Buka Antrean Verifikasi",
    steps: ["Buka transaksi dengan status Menunggu Verifikasi Pengembalian.", "Bandingkan foto dan keterangan peminjam dengan kondisi barang yang diterima.", "Terima pengembalian untuk menyelesaikan transaksi, atau tolak jika peminjam perlu memperbaiki pengajuan."],
  },
  {
    id: "import", title: "Impor data pengguna dari Excel", action: "Buka Import Excel",
    steps: ["Unduh Template Excel dan pertahankan nama serta urutan kolomnya.", "Lengkapi data pengguna, lalu unggah file melalui halaman Import Excel.", "Periksa hasil impor di Data Pengguna."],
  },
  {
    id: "reports", title: "Tinjau laporan inventaris", action: "Buka Laporan",
    steps: ["Buka Laporan untuk melihat ringkasan inventaris dan transaksi.", "Gunakan menu Peminjaman & Pengembalian untuk menelusuri detail transaksi atau riwayatnya."],
  },
] as const

export default function HelpCenter(props: {
  role: "Admin"
  onOpen: (page: "inventory" | "verify" | "import" | "reports") => void
} | {
  role: "Peminjam"
  adminEmail: string
  onOpenLoans: () => void
}) {
  if (props.role === "Peminjam") {
    return <BorrowerHelp email={props.adminEmail} onOpenLoans={props.onOpenLoans} />
  }

  return (
    <>
      <PageTitle eyebrow="PUSAT BANTUAN" title="Panduan Admin" subtitle="Ikuti langkah untuk mengelola inventaris, memproses transaksi, dan memperbarui data pengguna." />
      <section className="panel help-panel" aria-labelledby="admin-guide-title">
        <div className="panel-head">
          <div>
            <h2 id="admin-guide-title">Petunjuk penggunaan</h2>
            <p>Pilih topik untuk melihat langkah dan membuka fitur terkait.</p>
          </div>
        </div>
        <div className="help-body help-topics">
          {adminGuides.map((guide) => (
            <details key={guide.id}>
              <summary>{guide.title}<Icon name="chevron" size={18} /></summary>
              <div>
                <ol>{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol>
                <Button variant="secondary" icon="arrow" onClick={() => props.onOpen(guide.id === "return" ? "verify" : guide.id)}>{guide.action}</Button>
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

function BorrowerHelp({ email, onOpenLoans }: { email: string; onOpenLoans: () => void }) {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null)
  const [status, setStatus] = useState("")
  const mailto = `mailto:${encodeURIComponent(email).replace(/%40/g, "@")}`

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = String(fields.get("message") ?? "").trim()
    const reference = String(fields.get("reference") ?? "").trim()
    if (!message) {
      setStatus("Isi keterangan sebelum menyiapkan draf.")
      return
    }
    setDraft({
      subject: `Bantuan Inventaris PTIK: ${fields.get("topic")}`,
      body: `Yth. Admin Inventaris PTIK,\n\n${message}${reference ? `\n\nNomor transaksi atau kode barang: ${reference}` : ""}\n\nTerima kasih.`,
    })
    setStatus("Draf siap. Periksa isinya, lalu kirim dari aplikasi email Anda.")
  }

  return (
    <>
      <PageTitle eyebrow="PUSAT BANTUAN" title="Bantuan Peminjam" subtitle="Ada kendala atau ingin menyampaikan aduan? Siapkan pesan untuk Admin Inventaris PTIK." />
      <div className="help-layout">
        <section className="panel help-panel" aria-labelledby="contact-admin-title">
          <div className="panel-head">
            <div>
              <h2 id="contact-admin-title">Hubungi Admin</h2>
              <p>Tujuan email: <a className="help-email" href={mailto}>{email}</a></p>
            </div>
          </div>
          <div className="help-body">
            <form onSubmit={prepareDraft} onChange={() => { setDraft(null); setStatus("") }}>
              <div className="form-grid">
                <label className="wide">Topik
                  <select name="topic" defaultValue="" required>
                    <option value="" disabled>Pilih topik bantuan</option>
                    {borrowerTopics.map((topic) => <option key={topic}>{topic}</option>)}
                  </select>
                </label>
                <label className="wide">Nomor transaksi atau kode barang <small className="field-hint">Opsional</small>
                  <input name="reference" placeholder="Masukkan nomor atau kode jika ada" maxLength={60} />
                </label>
                <label className="wide">Ceritakan kendalanya
                  <textarea name="message" required maxLength={1000} aria-describedby="help-privacy" placeholder="Jelaskan apa yang terjadi dan bantuan yang Anda perlukan." />
                </label>
              </div>
              <p id="help-privacy" className="field-hint">Jangan sertakan kata sandi atau informasi sensitif. Pesan tidak dikirim dari portal ini.</p>
              <div className="help-actions">
                <Button type="submit" icon="report">Siapkan Draf Email</Button>
              </div>
            </form>
            <p className="help-feedback" role="status">{status}</p>
            {draft && (
              <section className="help-draft" aria-label="Draf email bantuan">
                <strong>{draft.subject}</strong>
                <pre>{draft.body}</pre>
                <div className="help-actions">
                  <a className="btn btn-primary" href={`${mailto}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>
                    Buka Aplikasi Email <Icon name="arrow" size={16} />
                  </a>
                  <Button variant="secondary" onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`)
                      setStatus("Draf disalin. Tempel di layanan email yang Anda gunakan.")
                    } catch {
                      setStatus("Tidak dapat menyalin otomatis. Pilih dan salin teks draf di bawah secara manual.")
                    }
                  }}>Salin Draf</Button>
                </div>
              </section>
            )}
          </div>
        </section>
        <section className="panel help-panel" aria-labelledby="borrower-guide-title">
          <div className="panel-head"><h2 id="borrower-guide-title">Pertanyaan umum</h2></div>
          <div className="help-body help-topics">
            {borrowerGuides.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Icon name="chevron" size={18} /></summary>
                <div><p>{answer}</p></div>
              </details>
            ))}
            <div className="help-actions"><Button variant="secondary" icon="arrow" onClick={onOpenLoans}>Buka Peminjaman Saya</Button></div>
          </div>
        </section>
      </div>
    </>
  )
}
