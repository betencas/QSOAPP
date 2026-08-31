import { useState } from 'react'
import FormField from './FormField'
import { BANDS, MODES } from '../utils/constants'
import { fieldClasses } from '../utils/fieldClasses'
import { validateContact, hasErrors } from '../utils/validation'

function nowDate() {
  return new Date().toISOString().slice(0, 10)
}

function nowTime() {
  return new Date().toISOString().slice(11, 16)
}

function emptyForm() {
  return {
    date: nowDate(),
    time: nowTime(),
    callsign: '',
    band: '20m',
    mode: 'SSB',
    frequency: '',
    rstSent: '59',
    rstReceived: '59',
    notes: '',
  }
}

export default function ContactForm({ onAdd }) {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const normalized = { ...values, callsign: values.callsign.trim().toUpperCase() }
    const validationErrors = validateContact(normalized)
    setErrors(validationErrors)
    if (hasErrors(validationErrors)) return

    onAdd({
      id: crypto.randomUUID(),
      ...normalized,
      frequency: normalized.frequency.replace(',', '.'),
    })
    setValues(emptyForm())
    setErrors({})
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900"
    >
      <FormField label="Data" htmlFor="date" error={errors.date}>
        <input
          id="date"
          type="date"
          className={fieldClasses(errors.date)}
          value={values.date}
          max={nowDate()}
          onChange={(e) => update('date', e.target.value)}
        />
      </FormField>

      <FormField label="Hora (UTC)" htmlFor="time" error={errors.time}>
        <input
          id="time"
          type="time"
          className={fieldClasses(errors.time)}
          value={values.time}
          onChange={(e) => update('time', e.target.value)}
        />
      </FormField>

      <FormField label="Indicativo" htmlFor="callsign" error={errors.callsign}>
        <input
          id="callsign"
          type="text"
          placeholder="CT1ABC"
          className={`${fieldClasses(errors.callsign)} uppercase`}
          value={values.callsign}
          onChange={(e) => update('callsign', e.target.value.toUpperCase())}
        />
      </FormField>

      <FormField label="Frequência (MHz)" htmlFor="frequency" error={errors.frequency}>
        <input
          id="frequency"
          type="text"
          inputMode="decimal"
          placeholder="14.250"
          className={fieldClasses(errors.frequency)}
          value={values.frequency}
          onChange={(e) => update('frequency', e.target.value)}
        />
      </FormField>

      <FormField label="Banda" htmlFor="band" error={errors.band}>
        <select
          id="band"
          className={fieldClasses(errors.band)}
          value={values.band}
          onChange={(e) => update('band', e.target.value)}
        >
          {BANDS.map((band) => (
            <option key={band} value={band}>
              {band}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Modo" htmlFor="mode" error={errors.mode}>
        <select
          id="mode"
          className={fieldClasses(errors.mode)}
          value={values.mode}
          onChange={(e) => update('mode', e.target.value)}
        >
          {MODES.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="RST Enviado" htmlFor="rstSent" error={errors.rstSent}>
        <input
          id="rstSent"
          type="text"
          placeholder="59"
          className={fieldClasses(errors.rstSent)}
          value={values.rstSent}
          onChange={(e) => update('rstSent', e.target.value)}
        />
      </FormField>

      <FormField label="RST Recebido" htmlFor="rstReceived" error={errors.rstReceived}>
        <input
          id="rstReceived"
          type="text"
          placeholder="59"
          className={fieldClasses(errors.rstReceived)}
          value={values.rstReceived}
          onChange={(e) => update('rstReceived', e.target.value)}
        />
      </FormField>

      <div className="sm:col-span-2 lg:col-span-4">
        <FormField label="Notas / Observações" htmlFor="notes">
          <textarea
            id="notes"
            rows={2}
            className={fieldClasses(false)}
            value={values.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="Equipamento, condições de propagação, QSL, etc."
          />
        </FormField>
      </div>

      <div className="sm:col-span-2 lg:col-span-4">
        <button
          type="submit"
          className="w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 sm:w-auto"
        >
          Adicionar contacto
        </button>
      </div>
    </form>
  )
}
