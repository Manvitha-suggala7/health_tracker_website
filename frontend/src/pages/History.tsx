import { useState } from 'react'
import Card from '../components/Card'
import { HourlyBar, DailyLine } from '../components/Charts'
import { loadDailyLog, lastNDaysLogs, todayStr } from '../lib/storage'
import { seedSampleData } from '../lib/demo'

export default function History() {
  const [version, setVersion] = useState(0)
  const today = loadDailyLog()
  const last7 = lastNDaysLogs(7)

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">History</h2>
        <button className="px-3 py-1.5 rounded bg-blue-600 text-white" onClick={() => { seedSampleData(7); setVersion(v => v+1) }}>Load sample data</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title={`Water by hour (${today.date === todayStr() ? 'today' : today.date})`} accent="green">
          <HourlyBar data={today.waterByHour||new Array(24).fill(0)} label="Water (L)" color="#22c55e" />
        </Card>
        <Card title={`Sleep by hour (${today.date === todayStr() ? 'today' : today.date})`} accent="orange">
          <HourlyBar data={today.sleepByHour||new Array(24).fill(0)} label="Sleep (h)" color="#f59e0b" />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title={`Steps by hour (${today.date === todayStr() ? 'today' : today.date})`} accent="blue">
          <HourlyBar data={today.stepsByHour||new Array(24).fill(0)} label="Steps" color="#3b82f6" />
        </Card>
        <Card title="Water (last 7 days)" accent="green">
          <DailyLine logs={last7} pick={l => l.waterLiters} label="Water (L)" color="#22c55e" />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Sleep (last 7 days)" accent="orange">
          <DailyLine logs={last7} pick={l => l.sleepHours} label="Sleep (h)" color="#f59e0b" />
        </Card>
        <Card title="Steps (last 7 days)" accent="blue">
          <DailyLine logs={last7} pick={l => l.steps} label="Steps" color="#3b82f6" />
        </Card>
      </div>
    </div>
  )
}
