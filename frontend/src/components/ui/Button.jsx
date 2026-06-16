const variants = {
  primary:
    'bg-sky-500 text-white hover:bg-sky-400 focus:ring-sky-300',
  secondary:
    'bg-slate-800 text-slate-100 hover:bg-slate-700 focus:ring-slate-500',
  ghost: 'bg-transparent text-slate-100 hover:bg-slate-900 focus:ring-slate-400',
}

function Button({ as: Component = 'button', children, className, variant = 'primary', type = 'button', ...props }) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'
  const classes = `${baseClasses} ${variants[variant]} ${className ?? ''}`.trim()

  return (
    <Component
      type={Component === 'button' ? type : undefined}
      className={classes}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Button;
