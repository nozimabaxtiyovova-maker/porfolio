import { contacts } from './data.js'

const bases = { telegram: 'https://t.me/', github: 'https://github.com/', instagram: 'https://instagram.com/' }

function href(key, value) {
  if (key === 'email') return `mailto:${value}`
  if (!bases[key]) return ''
  return /^https?:\/\//.test(value) ? value : bases[key] + value.replace(/^@/, '')
}

export const filled = Object.entries(contacts)
  .map(([key, value]) => ({ key, value: value.trim() }))
  .filter((c) => c.value)
  .map((c) => ({ ...c, url: href(c.key, c.value) }))

// shahar va holatning o‘zi aloqa vositasi emas
export const reachable = filled.some((c) => c.url)
