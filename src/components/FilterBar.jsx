import { BANDS, MODES } from '../utils/constants'

const selectClasses =
  'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'

export default function FilterBar({ filters, onChange, onClear, resultCount }) {
  function update(field, value) {
    onChange({ ...filters, [field]: value })
  }

  const isActive = filters.search || filters.band || filters.mode || filters.dateFrom || filters.dateTo

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex min-w-[200px] flex-1 flex-col gap-1">
        <label htmlFor="search" className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Pesquisar (indicativo ou notas)
        </label>
        <input
          id="search"
          type="text"
          placeholder="ex: CT1ABC"
          className={selectClasses}
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="filter-band" className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Banda
        </label>
        <select
          id="filter-band"
          className={selectClasses}
          value={filters.band}
          onChange={(e) => update('band', e.target.value)}
        >
          <option value="">Todas</option>
          {BANDS.map((band) => (
            <option key={band} value={band}>
              {band}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="filter-mode" className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Modo
        </label>
        <select
          id="filter-mode"
          className={selectClasses}
          value={filters.mode}
          onChange={(e) => update('mode', e.target.value)}
        >
          <option value="">Todos</option>
          {MODES.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="filter-date-from" className="text-xs font-medium text-slate-600 dark:text-slate-400">
          De
        </label>
        <input
          id="filter-date-from"
          type="date"
          className={selectClasses}
          value={filters.dateFrom}
          onChange={(e) => update('dateFrom', e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="filter-date-to" className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Até
        </label>
        <input
          id="filter-date-to"
          type="date"
          className={selectClasses}
          value={filters.dateTo}
          onChange={(e) => update('dateTo', e.target.value)}
        />
      </div>

      {isActive && (
        <button
          type="button"
          onClick={onClear}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Limpar filtros
        </button>
      )}

      <span className="ml-auto self-center text-sm text-slate-500 dark:text-slate-400">
        {resultCount} {resultCount === 1 ? 'contacto' : 'contactos'}
      </span>
    </div>
  )
}
