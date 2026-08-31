const SORTABLE_COLUMNS = [
  { key: 'datetime', label: 'Data / Hora' },
  { key: 'callsign', label: 'Indicativo' },
  { key: 'band', label: 'Banda' },
  { key: 'mode', label: 'Modo' },
  { key: 'frequency', label: 'Frequência (MHz)' },
]

function SortIcon({ direction }) {
  if (!direction) return <span className="text-slate-300 dark:text-slate-600">↕</span>
  return <span>{direction === 'asc' ? '↑' : '↓'}</span>
}

export default function ContactTable({ contacts, sort, onSort, onDelete }) {
  function handleHeaderClick(key) {
    if (sort.key === key) {
      onSort({ key, direction: sort.direction === 'asc' ? 'desc' : 'asc' })
    } else {
      onSort({ key, direction: 'asc' })
    }
  }

  if (contacts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        Nenhum contacto encontrado.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
            {SORTABLE_COLUMNS.map((col) => (
              <th key={col.key} className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                <button
                  type="button"
                  onClick={() => handleHeaderClick(col.key)}
                  className="flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-400"
                >
                  {col.label}
                  <SortIcon direction={sort.key === col.key ? sort.direction : null} />
                </button>
              </th>
            ))}
            <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">RST (Env/Rec)</th>
            <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Notas</th>
            <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
              <span className="sr-only">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr
              key={c.id}
              className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
            >
              <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">
                {c.date} {c.time}
              </td>
              <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-slate-900 dark:text-slate-100">
                {c.callsign}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">{c.band}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">{c.mode}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">{c.frequency}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">
                {c.rstSent} / {c.rstReceived}
              </td>
              <td className="max-w-[240px] truncate px-4 py-3 text-slate-500 dark:text-slate-400" title={c.notes}>
                {c.notes}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => onDelete(c.id)}
                  className="rounded-md px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
