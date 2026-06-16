function Loader({ message = 'Loading...' }) {
  return (
    <div className="flex min-h-[180px] items-center justify-center rounded-3xl border border-slate-800 bg-slate-950 p-8 text-slate-100 shadow-xl shadow-slate-950/20">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-sky-400" />
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  )
}

export default Loader;
