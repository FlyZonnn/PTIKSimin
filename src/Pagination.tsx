import { useId, useRef, useState } from "react"
import { Icon } from "./App"
import "./pagination.css"

const pageSizes = [5, 10, 25]
const formatCount = new Intl.NumberFormat("id-ID")

export function usePagination<T>(
  items: T[],
  resetKey = "",
  initialPageSize = pageSizes[0],
) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const [pageSize, setPageSize] = useState(initialPageSize)
  const [position, setPosition] = useState({ page: 1, resetKey })
  const total = items.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const page =
    position.resetKey === resetKey ? Math.min(position.page, pageCount) : 1

  // Clamp after data changes without bringing back an invalid page if data grows again.
  if (page !== position.page || resetKey !== position.resetKey) {
    setPosition({ page, resetKey })
  }

  const offset = (page - 1) * pageSize
  return {
    items: items.slice(offset, offset + pageSize),
    listProps: { id, ref, tabIndex: -1, "data-pagination-results": true },
    controls: {
      id,
      total,
      page,
      pageCount,
      pageSize,
      offset,
      onPageChange(next: number) {
        if (next < 1 || next > pageCount || next === page) return
        setPosition({ page: next, resetKey })
        ref.current?.focus({ preventScroll: true })
        ref.current?.scrollIntoView({ block: "start", behavior: "instant" })
      },
      onPageSizeChange(size: number) {
        setPageSize(size)
        setPosition({ page: 1, resetKey })
      },
    },
  }
}

function pageNumbers(page: number, count: number) {
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1)
  if (page <= 4) return [1, 2, 3, 4, 5, "end-gap", count] as const
  if (page >= count - 3)
    return [
      1, "start-gap", count - 4, count - 3, count - 2, count - 1, count,
    ] as const
  return [1, "start-gap", page - 1, page, page + 1, "end-gap", count] as const
}

export default function Pagination({
  controls,
  label,
  unit,
  compact = false,
}: {
  controls: ReturnType<typeof usePagination>["controls"]
  label: string
  unit: string
  compact?: boolean
}) {
  const {
    id, total, page, pageCount, pageSize, offset, onPageChange, onPageSizeChange,
  } = controls
  if (!total || (compact && pageCount === 1)) return null

  const count = formatCount.format
  return (
    <div className={`pagination${compact ? " pagination--compact" : ""}`}>
      <div className="pagination-inner">
        <div className="pagination-summary">
          <span className="pagination-mark">
            <Icon name="list" size={20} />
          </span>
          <p role="status" aria-atomic="true">
            Menampilkan{" "}
            <strong>{count(offset + 1)}–{count(Math.min(offset + pageSize, total))}</strong>
            {" dari "}
            <strong>{count(total)}</strong> {unit}
          </p>
        </div>
        {!compact && (
          <label className="pagination-size">
            Per halaman
            <span>
              <select
                aria-label={`Jumlah ${unit} per halaman`}
                aria-controls={id}
                value={pageSize}
                onChange={(event) => onPageSizeChange(Number(event.target.value))}
              >
                {pageSizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
              <Icon name="chevron" size={14} />
            </span>
          </label>
        )}
        {pageCount > 1 && (
          <nav className="pagination-nav" aria-label={`Paginasi ${label}`}>
            <button
              type="button"
              className="pagination-button pagination-prev"
              aria-label="Halaman sebelumnya"
              aria-controls={id}
              disabled={page === 1}
              onClick={() => onPageChange(page - 1)}
            >
              <Icon name="chevron" />
            </button>
            <div className="pagination-numbers">
              {pageNumbers(page, pageCount).map((number) =>
                typeof number === "string" ? (
                  <span className="pagination-gap" aria-hidden="true" key={number}>
                    …
                  </span>
                ) : (
                  <button
                    type="button"
                    className="pagination-button"
                    key={number}
                    aria-label={`Halaman ${count(number)}`}
                    aria-controls={id}
                    aria-current={page === number ? "page" : undefined}
                    onClick={() => onPageChange(number)}
                  >
                    {count(number)}
                  </button>
                ),
              )}
            </div>
            <span className="pagination-current">
              Halaman <strong>{count(page)}</strong> / {count(pageCount)}
            </span>
            <button
              type="button"
              className="pagination-button"
              aria-label="Halaman berikutnya"
              aria-controls={id}
              disabled={page === pageCount}
              onClick={() => onPageChange(page + 1)}
            >
              <Icon name="chevron" />
            </button>
          </nav>
        )}
      </div>
    </div>
  )
}
