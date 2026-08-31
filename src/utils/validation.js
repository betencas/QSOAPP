import { BANDS, MODES } from './constants'

// Accepts standard amateur radio callsigns, e.g. CT1ABC, PY2XYZ, W1AW/QRP
const CALLSIGN_PATTERN = /^[A-Z0-9]{2,3}\d[A-Z0-9]{1,4}(\/[A-Z0-9]{1,4})?$/

// RST report: Readability (1-5), Strength (1-9), Tone (1-9, CW/digital only) e.g. "59" or "599"
const RST_PATTERN = /^[1-5][1-9][1-9]?$/

export function validateContact(values) {
  const errors = {}

  if (!values.date) {
    errors.date = 'A data é obrigatória.'
  } else if (values.date > new Date().toISOString().slice(0, 10)) {
    errors.date = 'A data não pode ser no futuro.'
  }

  if (!values.time) {
    errors.time = 'A hora é obrigatória.'
  }

  const callsign = (values.callsign || '').trim().toUpperCase()
  if (!callsign) {
    errors.callsign = 'O indicativo é obrigatório.'
  } else if (!CALLSIGN_PATTERN.test(callsign)) {
    errors.callsign = 'Indicativo inválido (ex: CT1ABC).'
  }

  if (!values.band || !BANDS.includes(values.band)) {
    errors.band = 'Selecione uma banda válida.'
  }

  if (!values.mode || !MODES.includes(values.mode)) {
    errors.mode = 'Selecione um modo válido.'
  }

  const frequency = String(values.frequency ?? '').trim()
  if (!frequency) {
    errors.frequency = 'A frequência é obrigatória.'
  } else if (!/^\d+([.,]\d+)?$/.test(frequency) || Number(frequency.replace(',', '.')) <= 0) {
    errors.frequency = 'Frequência inválida (use apenas números, em MHz).'
  }

  const rstSent = (values.rstSent || '').trim()
  if (!rstSent) {
    errors.rstSent = 'O RST enviado é obrigatório.'
  } else if (!RST_PATTERN.test(rstSent)) {
    errors.rstSent = 'RST inválido (ex: 59 ou 599).'
  }

  const rstReceived = (values.rstReceived || '').trim()
  if (!rstReceived) {
    errors.rstReceived = 'O RST recebido é obrigatório.'
  } else if (!RST_PATTERN.test(rstReceived)) {
    errors.rstReceived = 'RST inválido (ex: 59 ou 599).'
  }

  return errors
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
