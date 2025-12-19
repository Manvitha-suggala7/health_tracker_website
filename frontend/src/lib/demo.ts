import { saveDailyLog, todayStr } from './storage'

function clamp(n: number, min: number, max: number) { return Math.max(min, Math.min(max, n)) }

export function seedSampleData(days = 7) {
  const now = new Date()
  const rand = (min: number, max: number) => Math.random() * (max - min) + min

  for (let i = 0; i < days; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    const date = todayStr(d)

    // Build hourly arrays
    const waterByHour = new Array(24).fill(0)
    const sleepByHour = new Array(24).fill(0)
    const stepsByHour = new Array(24).fill(0)

    // Sleep roughly 23:00 - 07:00
    for (let h = 23; h < 24; h++) sleepByHour[h] = 0.5
    for (let h = 0; h < 7; h++) sleepByHour[h] = 1

    // Water every few hours during day
    for (let h = 8; h <= 22; h += 2) {
      waterByHour[h] = Math.round(rand(0.15, 0.35) * 100) / 100
    }

    // Steps during day, higher in evening
    for (let h = 7; h <= 21; h++) {
      const base = h >= 17 && h <= 19 ? rand(600, 1200) : rand(200, 700)
      stepsByHour[h] = Math.round(base)
    }

    const waterLiters = Math.round(waterByHour.reduce((a, b) => a + b, 0) * 100) / 100
    const sleepHours = Math.round(sleepByHour.reduce((a, b) => a + b, 0) * 2) / 2
    const steps = stepsByHour.reduce((a, b) => a + b, 0)

    // Calories
    const caloriesIn = Math.round(rand(1800, 2600))
    const caloriesOut = Math.round(rand(200, 600))

    saveDailyLog({
      date,
      caloriesIn,
      caloriesOut,
      waterLiters: clamp(waterLiters, 1.5, 3.5),
      sleepHours: clamp(sleepHours, 5.5, 9),
      steps: clamp(steps, 3000, 13000),
      waterByHour,
      sleepByHour,
      stepsByHour,
    })
  }
}
