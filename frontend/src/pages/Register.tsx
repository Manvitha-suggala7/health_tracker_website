import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'

const schema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
})

type FormData = z.infer<typeof schema>

export default function Register() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: FormData) => {
    console.log('register', data)
    navigate('/onboarding')
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="hidden md:block">
          <div className="h-full w-full overflow-hidden rounded-2xl shadow border bg-white">
            <img
              src="https://images.unsplash.com/photo-1516594798947-e65505dbb29d?q=80&w=1200&auto=format&fit=crop"
              alt="Healthy lifestyle"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div className="w-full bg-white rounded-2xl shadow border p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold">Create your account</h1>
            <p className="text-sm text-gray-500 mt-1">Start tracking your health in minutes</p>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="block text-sm mb-1">Username</label>
              <input className="w-full border rounded-lg px-3 py-2 outline-none focus:ring focus:ring-blue-200" type="text" placeholder="yourname" {...register('username')} />
              {errors.username && <p className="text-sm text-red-600 mt-1">{errors.username.message}</p>}
            </div>
            <div>
              <label className="block text-sm mb-1">Password</label>
              <input className="w-full border rounded-lg px-3 py-2 outline-none focus:ring focus:ring-blue-200" type="password" placeholder="••••••••" {...register('password')} />
              {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>}
            </div>
            <button disabled={isSubmitting} className="w-full bg-blue-600 text-white rounded-lg py-2.5 hover:bg-blue-700 disabled:opacity-50" type="submit">
              {isSubmitting ? 'Creating...' : 'Sign up'}
            </button>
          </form>
          <p className="text-sm text-center mt-4">Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Log in</Link></p>
        </div>
      </div>
    </div>
  )
}

