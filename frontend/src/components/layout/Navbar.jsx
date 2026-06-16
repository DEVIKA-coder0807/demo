import { Link } from 'react-router-dom'
import { LogOut, Home, UserPlus, ShieldCheck, Sparkles } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { ROUTES } from '../../constants/routes'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-slate-800 bg-slate-950/90 py-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-slate-100 sm:px-6">
        <Link to={ROUTES.HOME} className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
          <Sparkles className="h-6 w-6 text-sky-400" />
          Demo React
        </Link>

        <nav className="flex items-center gap-3 text-sm font-medium text-slate-300">
          <Link to={ROUTES.HOME} className="transition hover:text-white">Home</Link>
          {user ? (
            <>
              <Link to={ROUTES.DASHBOARD} className="transition hover:text-white">Dashboard</Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-slate-100 transition hover:bg-slate-700"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to={ROUTES.LOGIN} className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-slate-100 transition hover:bg-slate-700">
                <Home className="h-4 w-4" />
                Login
              </Link>
              <Link to={ROUTES.REGISTER} className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-white transition hover:bg-sky-400">
                <UserPlus className="h-4 w-4" />
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar;
