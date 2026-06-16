import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import ErrorMessage from '../components/common/ErrorMessage.jsx'
import Loader from '../components/common/Loader.jsx'
import { useAuth } from '../hooks/useAuth.jsx'
import { ROUTES } from '../constants/routes.js'

function Register() {
  const navigate = useNavigate()
  const { register: signup, loading, error } = useAuth()
  const [submitError, setSubmitError] = useState('')
  const { register, handleSubmit, watch, formState } = useForm({ mode: 'onTouched' })

  const onSubmit = async (data) => {
    setSubmitError('')
    if (data.password !== data.confirmPassword) {
      setSubmitError('Passwords must match')
      return
    }

    try {
      await signup({ name: data.name, email: data.email, password: data.password })
      navigate(ROUTES.DASHBOARD)
    } catch (err) {
      setSubmitError(err.message || 'Unable to register')
    }
  }

  if (loading) {
    return <Loader message="Creating your account…" />
  }

  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20 sm:p-10">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Register</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Create your user profile</h1>
      </div>
      {submitError ? <ErrorMessage message={submitError} /> : null}
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
        <Input
          label="Full name"
          placeholder="Jane Doe"
          {...register('name', { required: 'Name is required' })}
          error={formState.errors.name?.message}
        />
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
          placeholder="Choose a strong password"
          {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Password must be at least 8 characters' } })}
          error={formState.errors.password?.message}
        />
        <Input
          label="Confirm password"
          type="password"
          placeholder="Repeat your password"
          {...register('confirmPassword', { required: 'Please confirm your password' })}
          error={formState.errors.confirmPassword?.message}
        />
        <Button type="submit" className="w-full" variant="primary">
          Create account
        </Button>
      </form>
      <p className="mt-6 text-sm text-slate-400">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="font-medium text-white hover:text-sky-300">
          Sign in
        </Link>
      </p>
    </section>
  )
}

export default Register;
