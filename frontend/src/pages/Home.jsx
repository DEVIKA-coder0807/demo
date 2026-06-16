import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button.jsx'
import { ROUTES } from '../constants/routes.js'

function Home() {
  return (
    <section className="space-y-10 py-12 text-slate-100 sm:py-16">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-sky-500/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Production-ready UI</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Modern React frontend scaffold with routing, auth, and responsive UI.
            </h1>
            <p className="max-w-2xl text-slate-400">
              A clean, structured starting point for production apps built with React 19, Vite, Tailwind, and reusable architecture.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button as={Link} to={ROUTES.REGISTER} variant="primary">
                Start free
              </Button>
              <Button as={Link} to={ROUTES.DASHBOARD} variant="secondary">
                View dashboard
              </Button>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8"
          >
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Quick start</p>
                <p className="mt-4 text-lg font-semibold text-white">Login, register, and protect routes with context.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                  <p className="text-sm text-slate-400">Built-in page routing</p>
                  <p className="mt-2 text-sm text-slate-200">React Router DOM makes the navigation seamless.</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                  <p className="text-sm text-slate-400">Forms with validation</p>
                  <p className="mt-2 text-sm text-slate-200">React Hook Form handles login and registration forms cleanly.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Home;
