import { useMemo, useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactTable from './components/ContactTable'
import FilterBar from './components/FilterBar'
import ThemeToggle from './components/ThemeToggle'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { STORAGE_KEY } from './utils/constants'
import { downloadCsv } from './utils/csv'

const EMPTY_FILTERS = { search: '', band: '', mode: '', dateFrom: '', dateTo: '' }

export default function App() {
  const [contacts, setContacts] = useLocalStorage(STORAGE_KEY, [])
  const [theme, toggleTheme] = useTheme()
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [sort, setSort] = useState({ key: 'datetime', direction: 'desc' })

  function handleAdd(contact) {
    setContacts((prev) => [...prev, contact])
  }

  function handleDelete(id) {
    setContacts((prev) => prev.filter((c) => c.id !== id))
  }

  const filteredAndSorted = useMemo(() => {
    const search = filters.search.trim().toUpperCase()

    const filtered = contacts.filter((c) => {
      if (search && !c.callsign.includes(search) && !(c.notes || '').toUpperCase().includes(search)) {
        return false
      }
      if (filters.band && c.band !== filters.band) return false
      if (filters.mode && c.mode !== filters.mode) return false
      if (filters.dateFrom && c.date < filters.dateFrom) return false
      if (filters.dateTo && c.date > filters.dateTo) return false
      return true
    })

    const direction = sort.direction === 'asc' ? 1 : -1
    const sorted = [...filtered].sort((a, b) => {
      switch (sort.key) {
        case 'callsign':
          return a.callsign.localeCompare(b.callsign) * direction
        case 'band':
          return a.band.localeCompare(b.band) * direction
        case 'mode':
          return a.mode.localeCompare(b.mode) * direction
        case 'frequency':
          return (Number(a.frequency) - Number(b.frequency)) * direction
        case 'datetime':
        default: {
          const aKey = `${a.date}T${a.time}`
          const bKey = `${b.date}T${b.time}`
          return aKey.localeCompare(bKey) * direction
        }
      }
    })

    return sorted
  }, [contacts, filters, sort])

  return (
    <div className="min-h-screen bg-slate-50 pb-16 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight">📻 QSO Log</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Registo de contactos de rádio amador</p>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
        <section>
          <h2 className="mb-3 text-lg font-semibold">Novo contacto</h2>
          <ContactForm onAdd={handleAdd} />
        </section>

        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Contactos registados</h2>
            <button
              type="button"
              onClick={() => downloadCsv(filteredAndSorted)}
              disabled={filteredAndSorted.length === 0}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Exportar CSV
            </button>
          </div>

          <FilterBar
            filters={filters}
            onChange={setFilters}
            onClear={() => setFilters(EMPTY_FILTERS)}
            resultCount={filteredAndSorted.length}
          />

          <ContactTable
            contacts={filteredAndSorted}
            sort={sort}
            onSort={setSort}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  )
}
