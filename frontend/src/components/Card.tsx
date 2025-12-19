import type { ReactNode } from 'react'

export default function Card({ title, children, accent }: { title: ReactNode, children: ReactNode, accent?: 'blue'|'green'|'purple'|'orange' }) {
  const ring = accent === 'green' ? 'ring-green-200' : accent === 'purple' ? 'ring-purple-200' : accent === 'orange' ? 'ring-orange-200' : 'ring-blue-200'
  return (
    <div className={`rounded-xl border bg-white shadow-sm ring-1 ${ring} p-4`}> 
      <div className="text-sm font-medium text-gray-500 flex items-center gap-2">{title}</div>
      <div className="mt-2 text-gray-900">{children}</div>
    </div>
  )
}
