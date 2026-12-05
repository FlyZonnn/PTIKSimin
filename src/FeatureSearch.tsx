import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { Icon } from "./App"
import type { NavigationItem } from "./AppNavigation"
import "./feature-search.css"

function normalize(value: string) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
}

function findEntries(entries: NavigationItem[], query: string) {
  const search = normalize(query)
  if (!search) return entries

  const words = search.split(" ")
  return entries
    .flatMap((entry) => {
      const label = normalize(entry.label)
      const keywords = normalize(entry.keywords ?? "")
      if (!words.every((word) => label.includes(word) || keywords.includes(word))) return []
      const score = label === search ? 0 : label.startsWith(search) ? 1 : label.includes(search) ? 2 : 3
      return [{ entry, score }]
    })
    .sort((a, b) => a.score - b.score)
    .map(({ entry }) => entry)
}

export default function FeatureSearch({
  entries,
  onOpen,
}: {
  entries: NavigationItem[]
  onOpen: (key: string) => void
}) {
  const listId = useId()
  const input = useRef<HTMLInputElement>(null)
  const activeOption = useRef<HTMLLIElement>(null)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const matches = findEntries(entries, query)

  useEffect(() => {
    activeOption.current?.scrollIntoView({ block: "nearest" })
  }, [activeIndex])

  const close = () => {
    setOpen(false)
    setActiveIndex(-1)
  }
  const select = (entry: NavigationItem) => {
    close()
    setQuery("")
    onOpen(entry.key)
    const main = input.current?.closest("main")
    main?.focus({ preventScroll: true })
    main?.scrollTo({ top: 0, behavior: "instant" })
  }
  const handleKeys = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return
    if (event.key === "Escape" && open) {
      event.preventDefault()
      close()
    }
    if (event.key === "Enter" && open && matches.length) {
      event.preventDefault()
      select(matches[activeIndex] ?? matches[0])
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      setOpen(true)
      if (!matches.length) return
      const forward = event.key === "ArrowDown"
      setActiveIndex((index) => {
        if (index < 0) return forward ? 0 : matches.length - 1
        return (index + (forward ? 1 : -1) + matches.length) % matches.length
      })
    }
  }

  return (
    <div className="global-search feature-search" onBlur={close}>
      <label className="search-field">
        <Icon name="search" size={19} />
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label="Cari fitur atau halaman"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && matches[activeIndex] ? `${listId}-${activeIndex}` : undefined}
          autoComplete="off"
          enterKeyHint="go"
          placeholder="Mau membuka halaman apa?"
          value={query}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(-1)
            setOpen(true)
          }}
          onKeyDown={handleKeys}
        />
      </label>
      {open && (
        <div className="feature-search-menu">
          <p className="feature-search-title">
            {query.trim() ? "Halaman yang sesuai" : "Pilih halaman yang ingin dibuka"}
          </p>
          <ul
            id={listId}
            className="feature-search-list"
            role="listbox"
            aria-label="Fitur dan halaman"
          >
            {matches.map((entry, index) => {
              const active = index === activeIndex
              return (
                <li
                  id={`${listId}-${index}`}
                  ref={active ? activeOption : undefined}
                  key={entry.key}
                  role="option"
                  aria-selected={active}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => select(entry)}
                >
                  <span className="feature-search-icon">
                    <Icon name={entry.icon} size={19} />
                  </span>
                  <span className="feature-search-label">{entry.label}</span>
                  <Icon name="chevron" size={16} />
                </li>
              )
            })}
          </ul>
          {!matches.length && (
            <p className="feature-search-empty" role="status">
              Halaman belum ditemukan. Coba kata kunci seperti Inventaris,
              Peminjaman, atau Profil.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
