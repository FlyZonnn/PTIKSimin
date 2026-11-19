import { demoUsers } from "./DemoContext"

export const importColumns = [
  {
    name: "Email",
    description: "Email kampus unik dengan domain @unima.ac.id.",
    example: "nadia.putri@unima.ac.id",
  },
  {
    name: "Password",
    description: "Kata sandi contoh untuk akun demo, bukan kredensial asli.",
    example: "ptik123",
  },
  {
    name: "Nama pengguna",
    description: "Nama lengkap yang tampil pada profil dan pengajuan.",
    example: "Nadia Putri",
  },
  {
    name: "NIM/NIP",
    description: "Identitas mahasiswa atau dosen. Gunakan format teks.",
    example: "K3522051",
  },
  {
    name: "Role",
    description: "Jenis pengguna: Mahasiswa atau Dosen, sesuai profil demo.",
    example: "Mahasiswa",
  },
]
export const importExampleRows = demoUsers.map((user) => [
  user.email,
  "ptik123",
  user.name,
  user.nim,
  user.kind,
])

const xmlEscape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

// ZIP tanpa kompresi untuk template OOXML yang benar, bukan CSV yang diganti ekstensinya.
function zipFiles(files: Record<string, string>) {
  const encoder = new TextEncoder()
  const localParts: Uint8Array[] = [],
    directoryParts: Uint8Array[] = []
  let offset = 0,
    directorySize = 0
  for (const [name, content] of Object.entries(files)) {
    const filename = encoder.encode(name),
      data = encoder.encode(content)
    let crc = 0xffffffff
    for (const byte of data) {
      crc ^= byte
      for (let bit = 0; bit < 8; bit++)
        crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
    }
    crc = (crc ^ 0xffffffff) >>> 0
    const local = new Uint8Array(30 + filename.length),
      header = new DataView(local.buffer)
    header.setUint32(0, 0x04034b50, true)
    header.setUint16(4, 20, true)
    header.setUint16(12, 0x21, true)
    header.setUint32(14, crc, true)
    header.setUint32(18, data.length, true)
    header.setUint32(22, data.length, true)
    header.setUint16(26, filename.length, true)
    local.set(filename, 30)
    localParts.push(local, data)
    const directory = new Uint8Array(46 + filename.length),
      central = new DataView(directory.buffer)
    central.setUint32(0, 0x02014b50, true)
    central.setUint16(4, 20, true)
    central.setUint16(6, 20, true)
    central.setUint16(14, 0x21, true)
    central.setUint32(16, crc, true)
    central.setUint32(20, data.length, true)
    central.setUint32(24, data.length, true)
    central.setUint16(28, filename.length, true)
    central.setUint32(42, offset, true)
    directory.set(filename, 46)
    directoryParts.push(directory)
    directorySize += directory.length
    offset += local.length + data.length
  }
  const end = new Uint8Array(22),
    view = new DataView(end.buffer)
  const count = Object.keys(files).length
  view.setUint32(0, 0x06054b50, true)
  view.setUint16(8, count, true)
  view.setUint16(10, count, true)
  view.setUint32(12, directorySize, true)
  view.setUint32(16, offset, true)
  const result = new Uint8Array(offset + directorySize + end.length)
  let position = 0
  for (const part of [...localParts, ...directoryParts, end]) {
    result.set(part, position)
    position += part.length
  }
  return result
}

export function createImportTemplate() {
  const rows = [
    importColumns.map((column) => column.name),
    ...importExampleRows,
  ]
  const worksheet = `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="32" customWidth="1"/><col min="2" max="5" width="25" customWidth="1"/></cols><sheetData>${rows.map((row, index) => `<row r="${index + 1}">${row.map((value, col) => `<c r="${String.fromCharCode(65 + col)}${index + 1}" t="inlineStr"><is><t>${xmlEscape(value)}</t></is></c>`).join("")}</row>`).join("")}</sheetData><autoFilter ref="A1:E4"/></worksheet>`
  return zipFiles({
    "[Content_Types].xml":
      '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
    "_rels/.rels":
      '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    "xl/workbook.xml":
      '<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Pengguna PTIK" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels":
      '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
    "xl/worksheets/sheet1.xml": worksheet,
  })
}

export function downloadImportTemplate() {
  const bytes = createImportTemplate()
  const url = URL.createObjectURL(
    new Blob([bytes.buffer as ArrayBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
  )
  const link = document.createElement("a")
  link.href = url
  link.download = "Template-Pengguna-PTIK.xlsx"
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
