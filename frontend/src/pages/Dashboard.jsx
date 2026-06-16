import { useMemo } from 'react'
import { useAuth } from '../hooks/useAuth.jsx'
import { formatFullDate } from '../utils/formatDate.js'
import Button from '../components/ui/Button.jsx'

function Dashboard() {
  const { user, logout } = useAuth()
  const joinedDate = useMemo(() => formatFullDate(new Date()), [])

  return (
    <section className="space-y-8 rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20 sm:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Dashboard</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Welcome back, {user?.name ?? 'User'}.</h1>
        </div>
        <Button variant="secondary" onClick={logout}>
          Sign out
        </Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-6">
          <p className="text-sm text-slate-400">Signed in as</p>
          <p className="mt-2 text-lg font-semibold text-white">{user?.email ?? 'you@example.com'}</p>
        </div>
        <div className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-6">
          <p className="text-sm text-slate-400">Account created</p>
          <p className="mt-2 text-lg font-semibold text-white">{joinedDate}</p>
        </div>
      </div>
      <div className="rounded-[1.75rem] border border-slate-800 bg-slate-900/80 p-6">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">App summary</p>
        <p className="mt-3 text-slate-300">This dashboard uses a protected route structure, context-based authentication state, and a clean service layer for API calls.</p>
      </div>
    </section>
  )
}

export default Dashboard;
