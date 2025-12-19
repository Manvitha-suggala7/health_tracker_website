export type Profile = {
  name: string
  gender: 'male' | 'female' | 'other'
  age: number
  heightCm: number
  weightKg: number
}

const KEY = 'ht_profile_v1'

export function saveProfile(profile: Profile) {
  localStorage.setItem(KEY, JSON.stringify(profile))
}

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw) as Profile
  } catch {
    return null
  }
}

// Daily log storage (by ISO date)
export type DailyLog = {
  date: string // YYYY-MM-DD
  caloriesIn: number
  caloriesOut: number
  waterLiters: number
  sleepHours: number
  steps: number
  // hourly arrays (length 24) for quick charts
  waterByHour?: number[]
  sleepByHour?: number[]
  stepsByHour?: number[]
}

const LOG_PREFIX = 'ht_log_v1_'

export function todayStr(dateObj = new Date()): string {
  const y = dateObj.getFullYear()
  const m = String(dateObj.getMonth() + 1).padStart(2, '0')
  const d = String(dateObj.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function loadDailyLog(date = todayStr()): DailyLog {
  const raw = localStorage.getItem(LOG_PREFIX + date)
  if (!raw) {
    return { date, caloriesIn: 0, caloriesOut: 0, waterLiters: 0, sleepHours: 0, steps: 0, waterByHour: new Array(24).fill(0), sleepByHour: new Array(24).fill(0), stepsByHour: new Array(24).fill(0) }
  }
  try {
    const parsed = JSON.parse(raw) as DailyLog
    return { date,
      caloriesIn: parsed.caloriesIn||0,
      caloriesOut: parsed.caloriesOut||0,
      waterLiters: parsed.waterLiters||0,
      sleepHours: parsed.sleepHours||0,
      steps: parsed.steps||0,
      waterByHour: (parsed.waterByHour && parsed.waterByHour.length===24)? parsed.waterByHour : new Array(24).fill(0),
      sleepByHour: (parsed.sleepByHour && parsed.sleepByHour.length===24)? parsed.sleepByHour : new Array(24).fill(0),
      stepsByHour: (parsed.stepsByHour && parsed.stepsByHour.length===24)? parsed.stepsByHour : new Array(24).fill(0),
    }
  } catch {
    return { date, caloriesIn: 0, caloriesOut: 0, waterLiters: 0, sleepHours: 0, steps: 0, waterByHour: new Array(24).fill(0), sleepByHour: new Array(24).fill(0), stepsByHour: new Array(24).fill(0) }
  }
}

export function saveDailyLog(log: DailyLog) {
  localStorage.setItem(LOG_PREFIX + log.date, JSON.stringify(log))
}

function ensureToday(log?: DailyLog) {
  const current = log ?? loadDailyLog()
  if (current.date !== todayStr()) return loadDailyLog(todayStr())
  return current
}

export function addWater(amountLiters: number, hour = new Date().getHours()) {
  const log = ensureToday()
  log.waterLiters = Math.max(0, +(log.waterLiters + amountLiters).toFixed(2))
  if (!log.waterByHour) log.waterByHour = new Array(24).fill(0)
  log.waterByHour[hour] = +(log.waterByHour[hour] + amountLiters).toFixed(2)
  saveDailyLog(log)
  return log
}

export function addSleep(amountHours: number, hour = new Date().getHours()) {
  const log = ensureToday()
  log.sleepHours = Math.max(0, +(log.sleepHours + amountHours).toFixed(2))
  if (!log.sleepByHour) log.sleepByHour = new Array(24).fill(0)
  log.sleepByHour[hour] = +(log.sleepByHour[hour] + amountHours).toFixed(2)
  saveDailyLog(log)
  return log
}

export function addSteps(amount: number, hour = new Date().getHours()) {
  const log = ensureToday()
  log.steps = Math.max(0, Math.floor(log.steps + amount))
  if (!log.stepsByHour) log.stepsByHour = new Array(24).fill(0)
  log.stepsByHour[hour] = Math.max(0, Math.floor(log.stepsByHour[hour] + amount))
  saveDailyLog(log)
  return log
}

export function lastNDaysLogs(n: number): DailyLog[] {
  const out: DailyLog[] = []
  const today = new Date()
  for (let i=0;i<n;i++) {
    const d = new Date(today)
    d.setDate(today.getDate()-i)
    out.push(loadDailyLog(todayStr(d)))
  }
  return out.reverse()
}
