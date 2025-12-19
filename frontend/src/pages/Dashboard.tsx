import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import { loadProfile, loadDailyLog, saveDailyLog, todayStr, addWater, addSleep, addSteps } from '../lib/storage'
import { buildSummary } from '../lib/health'
import { HourlyBar } from '../components/Charts'

export default function Dashboard() {
  const navigate = useNavigate()
  const profile = loadProfile()
  const [log, setLog] = useState(() => loadDailyLog())
  const [waterHour, setWaterHour] = useState(() => new Date().getHours())
  const [sleepHour, setSleepHour] = useState(() => new Date().getHours())
  const [stepsHour, setStepsHour] = useState(() => new Date().getHours())
  const [waterAdd, setWaterAdd] = useState(0.25)
  const [sleepAdd, setSleepAdd] = useState(0.5)
  const [stepsAdd, setStepsAdd] = useState(500)

  useEffect(() => {
    if (!profile) navigate('/onboarding')
  }, [profile, navigate])

  const summary = useMemo(() => (profile ? buildSummary(profile) : null), [profile])

  const remaining = useMemo(() => {
    if (!summary) return null
    const net = log.caloriesIn - log.caloriesOut
    const caloriesRemaining = Math.max(0, summary.calorieTarget - net)
    const waterRemaining = Math.max(0, +(summary.waterTargetLiters - log.waterLiters).toFixed(2))
    const sleepRemaining = Math.max(0, +(summary.sleepTargetHours - log.sleepHours).toFixed(2))
    const stepsRemaining = Math.max(0, 10000 - log.steps)
    return { caloriesRemaining, waterRemaining, sleepRemaining, stepsRemaining, net }
  }, [summary, log])

  function updateLog(patch: Partial<typeof log>) {
    const updated = { ...log, ...patch, date: todayStr() }
    setLog(updated)
    saveDailyLog(updated)
  }

  if (!profile || !summary || !remaining) return null

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title={<span className="inline-flex items-center gap-2">Remaining Today <span aria-hidden>📊</span></span>} accent="blue">
          <div className="text-2xl font-semibold">Calories left: {remaining.caloriesRemaining} kcal</div>
          <div className="text-sm text-gray-500">Target {summary.calorieTarget} • Net today {remaining.net} kcal</div>
          <div className="text-sm text-gray-500">Water left: {remaining.waterRemaining} L • Sleep left: {remaining.sleepRemaining} h • Steps left: {remaining.stepsRemaining}</div>
        </Card>
        <Card title={<span className="inline-flex items-center gap-2">Profile <span aria-hidden>👤</span></span>} accent="purple">
          <div className="text-sm text-gray-700">{profile.name} • {profile.gender} • {profile.age} yrs</div>
          <div className="text-sm text-gray-500">{profile.heightCm} cm • {profile.weightKg} kg</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card title={<span className="inline-flex items-center gap-2">Water Intake <span aria-hidden>💧</span></span>} accent="green">
          <div className="text-3xl font-semibold">{log.waterLiters} / {summary.waterTargetLiters} L</div>
          <div className="text-sm text-gray-500 mt-1">Enter today\'s water</div>
          <div className="mt-3 flex items-center gap-2">
            <input type="number" step="0.1" className="w-28 border rounded px-2 py-1" value={log.waterLiters}
              onChange={e => updateLog({ waterLiters: Math.max(0, Number(e.target.value)) })} />
            <button className="px-3 py-1.5 rounded bg-blue-600 text-white" onClick={() => saveDailyLog(log)}>Save</button>
            <button className="px-3 py-1.5 rounded border" onClick={() => setLog(addWater(0.25))}>+250ml</button>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span>Add</span>
            <input type="number" step="0.05" className="w-20 border rounded px-2 py-1" value={waterAdd}
              onChange={e => setWaterAdd(Math.max(0, Number(e.target.value)))} />
            <span>L at hour</span>
            <select className="border rounded px-2 py-1" value={waterHour} onChange={e => setWaterHour(Number(e.target.value))}>
              {Array.from({length:24}).map((_,i)=>(<option key={i} value={i}>{String(i).padStart(2,'0')}</option>))}
            </select>
            <button className="px-3 py-1.5 rounded border" onClick={()=> setLog(addWater(waterAdd, waterHour))}>Add</button>
          </div>
          <div className="mt-4">
            <HourlyBar data={log.waterByHour||new Array(24).fill(0)} label="Water (L)" color="#22c55e" />
          </div>
        </Card>
        <Card title={<span className="inline-flex items-center gap-2">Sleep <span aria-hidden>💤</span></span>} accent="orange">
          <div className="text-3xl font-semibold">{log.sleepHours} / {summary.sleepTargetHours} h</div>
          <div className="text-sm text-gray-500 mt-1">Target based on age</div>
          <div className="mt-3 flex items-center gap-2">
            <input type="number" step="0.5" className="w-28 border rounded px-2 py-1" value={log.sleepHours}
              onChange={e => updateLog({ sleepHours: Math.max(0, Number(e.target.value)) })} />
            <button className="px-3 py-1.5 rounded bg-blue-600 text-white" onClick={() => saveDailyLog(log)}>Save</button>
            <button className="px-3 py-1.5 rounded border" onClick={() => setLog(addSleep(0.5))}>+0.5h</button>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span>Add</span>
            <input type="number" step="0.25" className="w-20 border rounded px-2 py-1" value={sleepAdd}
              onChange={e => setSleepAdd(Math.max(0, Number(e.target.value)))} />
            <span>h at hour</span>
            <select className="border rounded px-2 py-1" value={sleepHour} onChange={e => setSleepHour(Number(e.target.value))}>
              {Array.from({length:24}).map((_,i)=>(<option key={i} value={i}>{String(i).padStart(2,'0')}</option>))}
            </select>
            <button className="px-3 py-1.5 rounded border" onClick={()=> setLog(addSleep(sleepAdd, sleepHour))}>Add</button>
          </div>
          <div className="mt-4">
            <HourlyBar data={log.sleepByHour||new Array(24).fill(0)} label="Sleep (h)" color="#f59e0b" />
          </div>
        </Card>
        <Card title={<span className="inline-flex items-center gap-2">Steps <span aria-hidden>🚶</span></span>} accent="blue">
          <div className="text-3xl font-semibold">{log.steps} / 10,000</div>
          <div className="text-sm text-gray-500 mt-1">Set your daily step goal</div>
          <div className="mt-3 flex items-center gap-2">
            <input type="number" className="w-28 border rounded px-2 py-1" value={log.steps}
              onChange={e => updateLog({ steps: Math.max(0, Math.floor(Number(e.target.value))) })} />
            <button className="px-3 py-1.5 rounded bg-blue-600 text-white" onClick={() => saveDailyLog(log)}>Save</button>
            <button className="px-3 py-1.5 rounded border" onClick={() => setLog(addSteps(500))}>+500</button>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span>Add</span>
            <input type="number" step="50" className="w-24 border rounded px-2 py-1" value={stepsAdd}
              onChange={e => setStepsAdd(Math.max(0, Math.floor(Number(e.target.value))))} />
            <span>steps at hour</span>
            <select className="border rounded px-2 py-1" value={stepsHour} onChange={e => setStepsHour(Number(e.target.value))}>
              {Array.from({length:24}).map((_,i)=>(<option key={i} value={i}>{String(i).padStart(2,'0')}</option>))}
            </select>
            <button className="px-3 py-1.5 rounded border" onClick={()=> setLog(addSteps(stepsAdd, stepsHour))}>Add</button>
          </div>
          <div className="mt-4">
            <HourlyBar data={log.stepsByHour||new Array(24).fill(0)} label="Steps" color="#3b82f6" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title={<span className="inline-flex items-center gap-2">BMI & Calories <span aria-hidden>🔥</span></span>} accent="purple">
          <div className="flex flex-col sm:flex-row sm:items-end gap-6">
            <div>
              <div className="text-sm text-gray-500">BMI</div>
              <div className="text-2xl font-semibold">{summary.bmi} ({summary.bmiCategory})</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">BMR</div>
              <div className="text-2xl font-semibold">{summary.bmr} kcal</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">TDEE</div>
              <div className="text-2xl font-semibold">{summary.tdee} kcal</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="text-sm text-gray-500">Calories eaten</div>
              <div className="mt-1 flex gap-2 items-center">
                <input type="number" className="w-28 border rounded px-2 py-1" value={log.caloriesIn}
                  onChange={e => updateLog({ caloriesIn: Math.max(0, Math.floor(Number(e.target.value))) })} />
                <span className="text-sm text-gray-500">kcal</span>
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Calories burned</div>
              <div className="mt-1 flex gap-2 items-center">
                <input type="number" className="w-28 border rounded px-2 py-1" value={log.caloriesOut}
                  onChange={e => updateLog({ caloriesOut: Math.max(0, Math.floor(Number(e.target.value))) })} />
                <span className="text-sm text-gray-500">kcal</span>
              </div>
            </div>
          </div>
        </Card>
        <Card title={<span className="inline-flex items-center gap-2">Today’s Summary <span aria-hidden>📈</span></span>} accent="green">
          <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
            <li>Calories intake: {log.caloriesIn} kcal</li>
            <li>Calories burned: {log.caloriesOut} kcal</li>
            <li>Net: {remaining.net} kcal (Target {summary.calorieTarget})</li>
            <li>Water: {log.waterLiters} / {summary.waterTargetLiters} L</li>
            <li>Sleep: {log.sleepHours} / {summary.sleepTargetHours} h</li>
            <li>Steps: {log.steps} / 10,000</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
