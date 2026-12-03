import { Button, Icon, Modal } from "./App"

export default function LogoutDialog({
  name,
  email,
  compact = false,
  onCancel,
  onConfirm,
}: {
  name: string
  email: string
  compact?: boolean
  onCancel: () => void
  onConfirm: () => void
}) {
  return (
    <Modal
      title="Keluar dari Akun?"
      subtitle="Konfirmasi akhir sesi · PTIK INVENTARIS"
      onClose={onCancel}
    >
      <div className="student-modal-body logout-dialog-body">
        {!compact && (
          <>
            <div className="logout-illustration">
              <Icon name="logout" size={30} />
            </div>
            <p>
              Apakah Anda yakin ingin keluar? Sesi Anda akan diakhiri dan Anda
              akan kembali ke halaman login.
            </p>
          </>
        )}
        <div className="logout-account">
          <span className="directory-avatar">
            <Icon name="user" size={24} />
          </span>
          <div>
            <strong>{name}</strong>
            <span>{email}</span>
          </div>
        </div>
        {!compact && (
          <p className="field-hint">
            Data demo tetap tersedia selama halaman tidak dimuat ulang. Pilih
            Batal untuk melanjutkan aktivitas Anda.
          </p>
        )}
        <div className="modal-actions">
          <Button variant="secondary" onClick={onCancel}>
            Batal
          </Button>
          <Button variant="danger" icon="logout" onClick={onConfirm}>
            Ya, Keluar
          </Button>
        </div>
      </div>
    </Modal>
  )
}
