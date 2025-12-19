import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { saveProfile } from '../lib/storage'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  gender: z.enum(['male', 'female', 'other']),
  age: z.coerce.number().int().min(5).max(120),
  heightCm: z.coerce.number().min(50).max(260),
  weightKg: z.coerce.number().min(10).max(400),
})

type FormData = z.infer<typeof schema>

export default function Onboarding() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    // Cast due to react-hook-form + zod v4 type inference differences under strict TS
    resolver: zodResolver(schema) as any,
    defaultValues: { gender: 'male' }
  })

  const onSubmit = async (data: FormData) => {
    saveProfile({
      name: data.name,
      gender: data.gender,
      age: data.age,
      heightCm: data.heightCm,
      weightKg: data.weightKg,
    })
    navigate('/dashboard')
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow border p-6">
        <h1 className="text-2xl font-semibold mb-1">Complete your profile</h1>
        <p className="text-sm text-gray-500 mb-6">We’ll personalize your targets based on this info.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-1">
            <label className="block text-sm mb-1">Name</label>
            <input className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-200" {...register('name')} placeholder="John" />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
          </div>
          <div className="col-span-1">
            <label className="block text-sm mb-1">Gender</label>
            <select className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-200" {...register('gender')}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && <p className="text-xs text-red-600 mt-1">{errors.gender.message}</p>}
          </div>
          <div className="col-span-1">
            <label className="block text-sm mb-1">Age (years)</label>
            <input type="number" className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-200" {...register('age')} placeholder="25" />
            {errors.age && <p className="text-xs text-red-600 mt-1">{errors.age.message}</p>}
          </div>
          <div className="col-span-1">
            <label className="block text-sm mb-1">Height (cm)</label>
            <input type="number" className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-200" {...register('heightCm')} placeholder="170" />
            {errors.heightCm && <p className="text-xs text-red-600 mt-1">{errors.heightCm.message}</p>}
          </div>
          <div className="col-span-1">
            <label className="block text-sm mb-1">Weight (kg)</label>
            <input type="number" className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-200" {...register('weightKg')} placeholder="65" />
            {errors.weightKg && <p className="text-xs text-red-600 mt-1">{errors.weightKg.message}</p>}
          </div>
          <div className="col-span-1 md:col-span-2 mt-2">
            <button disabled={isSubmitting} className="w-full bg-blue-600 text-white rounded py-2.5 hover:bg-blue-700 disabled:opacity-50" type="submit">
              {isSubmitting ? 'Saving...' : 'Save and continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
