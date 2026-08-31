const baseInputClasses =
  'w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-sky-500 dark:bg-slate-800 dark:text-slate-100'

export function fieldClasses(hasError) {
  return `${baseInputClasses} ${
    hasError
      ? 'border-red-400 focus:ring-red-500 dark:border-red-500'
      : 'border-slate-300 dark:border-slate-700'
  }`
}
