import { TABLE_COLUMNS } from './constants'

function escapeCsvField(value) {
  const str = String(value ?? '')
  if (/[",\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function contactsToCsv(contacts) {
  const headers = ['Data', 'Hora', ...TABLE_COLUMNS.filter((c) => c.key !== 'datetime').map((c) => c.label)]
  const rows = contacts.map((c) => [
    c.date,
    c.time,
    c.callsign,
    c.band,
    c.mode,
    c.frequency,
    c.rstSent,
    c.rstReceived,
    c.notes,
  ])

  const lines = [headers, ...rows].map((row) => row.map(escapeCsvField).join(';'))
  return lines.join('\n')
}

export function downloadCsv(contacts, filename = 'qso-log.csv') {
  const csv = contactsToCsv(contacts)
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
