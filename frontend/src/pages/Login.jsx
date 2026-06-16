import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import ErrorMessage from '../components/common/ErrorMessage.jsx'
import Loader from '../components/common/Loader.jsx'
import { useAuth } from '../hooks/useAuth.jsx'
import { ROUTES } from '../constants/routes.js'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, loading, error } = useAuth()
  const [submitError, setSubmitError] = useState('')
  const { register, handleSubmit, formState } = useForm({ mode: 'onTouched' })

  const from = location.state?.from?.pathname || ROUTES.DASHBOARD

  const onSubmit = async (data) => {
    setSubmitError('')
    try {
      await login(data)
      navigate(from, { replace: true })
    } catch (err) {
      setSubmitError(err.message || 'Unable to sign in')
    }
  }

  if (loading) {
    return <Loader message="Signing you in…" />
  }

  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20 sm:p-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Login</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Access your dashboard</h1>
        </div>
        <Link to={ROUTES.REGISTER} className="text-sm text-slate-400 transition hover:text-slate-100">
          Create account
        </Link>
      </div>
      {submitError ? <ErrorMessage message={submitError} /> : null}
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          {...register('email', { required: 'Email is required' })}
          error={formState.errors.email?.message}
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          {...register('password', { required: 'Password is required' })}
          error={formState.errors.password?.message}
        />
        <Button type="submit" className="w-full" variant="primary">
          Sign in
        </Button>
      </form>
      {error ? <p className="mt-6 text-sm text-rose-400">{error}</p> : null}
    </section>
  )
}

export default Login;
