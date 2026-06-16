import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import { ROUTES } from '../constants/routes.js'

function NotFound() {
  return (
    <section className="grid min-h-[calc(100vh-10rem)] place-items-center px-4 py-16 text-center text-slate-100 sm:px-6">
      <div className="max-w-xl rounded-[2rem] border border-slate-800 bg-slate-950/80 p-10 shadow-xl shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-slate-400">The route you requested does not exist or has moved. Use the link below to continue.</p>
        <Link to={ROUTES.HOME} className="mt-8 inline-block">
          <Button variant="primary">Go back home</Button>
        </Link>
      </div>
    </section>
  )
}

export default NotFound;
