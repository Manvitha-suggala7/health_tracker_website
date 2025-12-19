import { useMemo } from 'react'
import Card from '../components/Card'
import { loadProfile } from '../lib/storage'
import { buildSummary } from '../lib/health'

export default function Diet() {
  const profile = loadProfile()
  const summary = useMemo(() => (profile ? buildSummary(profile) : null), [profile])
  if (!profile || !summary) return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="text-sm text-gray-600">Please complete your profile first.</div>
    </div>
  )

  const lossTarget = Math.max(1200, Math.round(summary.tdee - 500))
  const fitnessTarget = summary.tdee

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title={<span className="inline-flex items-center gap-2">Your Daily Targets <span aria-hidden>🎯</span></span>} accent="purple">
          <div className="space-y-1 text-sm text-gray-700">
            <div>TDEE: <span className="font-semibold">{summary.tdee} kcal</span></div>
            <div>Weight Loss target: <span className="font-semibold">{lossTarget} kcal</span></div>
            <div>Fitness/Maintenance target: <span className="font-semibold">{fitnessTarget} kcal</span></div>
          </div>
        </Card>
        <Card title={<span className="inline-flex items-center gap-2">Macros (guide) <span aria-hidden>⚖️</span></span>} accent="blue">
          <div className="text-sm text-gray-700">Protein 25-30% • Fats 25-30% • Carbs 40-50%</div>
          <div className="text-xs text-gray-500">Adjust based on preference/activity.</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title={<span className="inline-flex items-center gap-2">Weight Loss Diet (sample) <span aria-hidden>🥗</span></span>} accent="green">
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
            <li>Breakfast: Oats + eggs; fruit (350 kcal)</li>
            <li>Snack: Greek yogurt or nuts (150 kcal)</li>
            <li>Lunch: Grilled chicken/tofu + veggies + brown rice (500 kcal)</li>
            <li>Snack: Fruit or salad (150 kcal)</li>
            <li>Dinner: Fish/Paneer + vegetables (400 kcal)</li>
          </ul>
          <div className="text-xs text-gray-500 mt-2">Aim near {lossTarget} kcal/day.</div>
        </Card>
        <Card title={<span className="inline-flex items-center gap-2">Fitness/Maintenance Diet (sample) <span aria-hidden>🏋️</span></span>} accent="orange">
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
            <li>Breakfast: Eggs + whole grain toast + fruit (500 kcal)</li>
            <li>Snack: Smoothie or nuts (250 kcal)</li>
            <li>Lunch: Lean protein + veggies + quinoa (650 kcal)</li>
            <li>Snack: Yogurt + berries (200 kcal)</li>
            <li>Dinner: Protein + vegetables + potatoes/pasta (600 kcal)</li>
          </ul>
          <div className="text-xs text-gray-500 mt-2">Aim near {fitnessTarget} kcal/day.</div>
        </Card>
      </div>

      <Card title={<span className="inline-flex items-center gap-2">Tips <span aria-hidden>💡</span></span>} accent="blue">
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
          <li>Prioritize whole foods and adequate protein.</li>
          <li>Stay hydrated: {summary.waterTargetLiters} L/day.</li>
          <li>Sleep target: {summary.sleepTargetHours} hours for better recovery.</li>
          <li>Adjust calories based on progress every 2 weeks.</li>
        </ul>
      </Card>
    </div>
  )
}

