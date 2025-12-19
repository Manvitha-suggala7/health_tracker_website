import type { Profile } from './storage'

export type Summary = {
  bmi: number
  bmiCategory: 'Underweight' | 'Normal' | 'Overweight' | 'Obese'
  bmr: number
  tdee: number
  calorieTarget: number
  waterTargetLiters: number
  sleepTargetHours: number
}

export function calcBMI(weightKg: number, heightCm: number) {
  const h = heightCm / 100
  if (h <= 0) return 0
  return +(weightKg / (h * h)).toFixed(1)
}

export function bmiCategory(bmi: number): Summary['bmiCategory'] {
  if (bmi === 0) return 'Underweight'
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Normal'
  if (bmi < 30) return 'Overweight'
  return 'Obese'
}

export function calcBMR(profile: Profile) {
  const { gender, weightKg, heightCm, age } = profile
  if (gender === 'female') {
    return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age - 161)
  }
  // male or other
  return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age + 5)
}

export function calcTDEE(bmr: number, activity: 'sedentary'|'light'|'moderate'|'active'|'very') {
  const factor = activity === 'sedentary' ? 1.2
    : activity === 'light' ? 1.375
    : activity === 'moderate' ? 1.55
    : activity === 'active' ? 1.725
    : 1.9
  return Math.round(bmr * factor)
}

export function waterTargetLiters(weightKg: number) {
  // 35 ml/kg
  return +(Math.round(weightKg * 35) / 1000).toFixed(2)
}

export function sleepTargetHours(age: number) {
  if (age < 6) return 11
  if (age <= 13) return 10
  if (age <= 17) return 9
  if (age <= 64) return 8
  return 8
}

export function buildSummary(profile: Profile): Summary {
  const bmi = calcBMI(profile.weightKg, profile.heightCm)
  const bmr = calcBMR(profile)
  const tdee = calcTDEE(bmr, 'light')
  return {
    bmi,
    bmiCategory: bmiCategory(bmi),
    bmr,
    tdee,
    calorieTarget: tdee, // adjust later with goals
    waterTargetLiters: waterTargetLiters(profile.weightKg),
    sleepTargetHours: sleepTargetHours(profile.age),
  }
}
