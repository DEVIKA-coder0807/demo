function ErrorMessage({ message }) {
  if (!message) return null

  return (
    <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage;
