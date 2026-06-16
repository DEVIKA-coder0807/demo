function Input({ label, error, className, ...props }) {
  return (
    <div className={className ?? 'space-y-2'}>
      {label ? (
        <label className="block text-sm font-semibold text-slate-100">{label}</label>
      ) : null}
      <input
        className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none ring-2 ring-transparent transition focus:border-sky-400 focus:ring-sky-400"
        {...props}
      />
      {error ? <p className="text-sm text-rose-400">{error}</p> : null}
    </div>
  )
}

export default Input;
