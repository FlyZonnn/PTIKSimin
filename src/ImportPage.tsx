import { Button, Icon, PageTitle } from "./App"
import { CredentialImport } from "./PrototypeUI"
import {
  downloadImportTemplate,
  importColumns,
  importExampleRows,
} from "./importTemplate"

export default function ImportPage() {
  return (
    <>
      <PageTitle
        eyebrow="ADMINISTRASI PENGGUNA"
        title="Import Excel"
        subtitle="Siapkan profil peminjam dengan format yang konsisten dan mudah diperiksa."
        actions={
          <Button
            variant="secondary"
            icon="download"
            onClick={downloadImportTemplate}
          >
            Unduh Template Excel
          </Button>
        }
      />
      <div className="import-workspace">
        <section className="panel import-file-panel">
          <div className="panel-head">
            <div>
              <span className="section-kicker">01 / IMPORT FILE</span>
              <h2>Unggah data pengguna</h2>
              <p>.xlsx atau .xls · maksimal 10 MB</p>
            </div>
            <Icon name="upload" size={24} />
          </div>
          <div className="import-panel-body">
            <CredentialImport />
            <div className="import-privacy">
              <Icon name="check" />
              <div />
            </div>
          </div>
        </section>
        <section className="panel import-guide">
          <div className="panel-head">
            <div>
              <span className="section-kicker">02 / PANDUAN FORMAT</span>
              <h2>Struktur spreadsheet</h2>
              <p>
                Lima kolom sesuai format impor pengguna yang telah tersedia.
              </p>
            </div>
            <Icon name="report" size={24} />
          </div>
          <div className="import-panel-body">
            <div className="guide-meta">
              <span>
                <i className="required-dot" />
                Wajib pada template: 5 kolom
              </span>
              <span>Kolom opsional: tidak ada</span>
            </div>
            <div className="column-guide">
              {importColumns.map((column, index) => (
                <article key={column.name}>
                  <span className="column-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <div>
                    <h3>
                      {column.name}{" "}
                      <span className="required-label">Wajib</span>
                    </h3>
                    <p>{column.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="panel col-span-full min-w-0"
          aria-labelledby="import-preview-title"
        >
          <div className="import-panel-body">
            <div className="spreadsheet-preview">
              <div className="spreadsheet-title">
                <Icon name="grid" size={16} />
                <h2 id="import-preview-title" className="font-bold">Pengguna PTIK</h2>
                <span>Pratinjau format template</span>
              </div>
              <div
                className="spreadsheet-scroll"
                tabIndex={0}
                role="region"
                aria-label="Pratinjau spreadsheet lima kolom; geser untuk melihat semua kolom"
              >
                <table className="spreadsheet-table">
                  <thead>
                    <tr>
                      <th aria-label="Nomor baris" />
                      <th>A</th>
                      <th>B</th>
                      <th>C</th>
                      <th>D</th>
                      <th>E</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="spreadsheet-columns">
                      <th scope="row">1</th>
                      {importColumns.map((column) => (
                        <td key={column.name}>{column.name} *</td>
                      ))}
                    </tr>
                    {importExampleRows.map((row, index) => (
                      <tr key={index}>
                        <th scope="row">{index + 2}</th>
                        {row.map((value, col) => (
                          <td key={col}>{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Baris 1: nama kolom. Baris 2–4: pratinjau format data. Geser
                tabel jika diperlukan.
              </p>
            </div>
            <div className="import-rules">
              <h3>Sebelum memproses file</h3>
              <ol>
                <li>
                  Pertahankan nama dan urutan kelima kolom. Gunakan satu
                  pengguna per baris, tanpa sel gabungan.
                </li>
                <li>
                  Isi email kampus yang unik, nama lengkap, serta Role{" "}
                  <strong>Mahasiswa</strong> atau <strong>Dosen</strong>.
                </li>
                <li>
                  Atur NIM/NIP sebagai teks agar huruf dan angka nol di depan
                  tidak berubah.
                </li>
                <li>
                  Tetapkan kata sandi awal yang kuat dan arahkan pengguna untuk
                  memperbaruinya setelah aktivasi akun.
                </li>
              </ol>
            </div>
            <p className="info-note">
              <Icon name="report" />
              Sistem memeriksa ekstensi, ukuran, dan kelengkapan file sebelum
              data pengguna diproses.
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
