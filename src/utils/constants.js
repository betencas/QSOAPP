export const BANDS = [
  '160m', '80m', '60m', '40m', '30m', '20m', '17m', '15m', '12m', '10m',
  '6m', '4m', '2m', '70cm', '23cm',
]

export const MODES = [
  'SSB', 'CW', 'FM', 'AM', 'RTTY', 'PSK31', 'FT8', 'FT4', 'JT65', 'DMR', 'D-STAR', 'C4FM',
]

export const STORAGE_KEY = 'qsoapp.contacts'
export const THEME_KEY = 'qsoapp.theme'

export const TABLE_COLUMNS = [
  { key: 'datetime', label: 'Data / Hora' },
  { key: 'callsign', label: 'Indicativo' },
  { key: 'band', label: 'Banda' },
  { key: 'mode', label: 'Modo' },
  { key: 'frequency', label: 'Frequência (MHz)' },
  { key: 'rstSent', label: 'RST Enviado' },
  { key: 'rstReceived', label: 'RST Recebido' },
  { key: 'notes', label: 'Notas' },
]
