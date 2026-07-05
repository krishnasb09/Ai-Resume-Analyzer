import { ArrowRight, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'

function Button({
  children,
  to,
  type = 'button',
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-70'
  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/20',
    secondary:
      'border border-slate-200 bg-white text-slate-800 shadow-sm hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md',
    ghost: 'text-slate-700 hover:bg-slate-100 hover:text-blue-700',
  }
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-3 text-sm sm:text-base',
    lg: 'px-7 py-4 text-base',
  }
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const Icon = loading ? Loader2 : icon

  const content = (
    <>
      {Icon ? <Icon className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} /> : null}
      <span>{children}</span>
      {!loading && variant === 'primary' ? <ArrowRight className="h-5 w-5" /> : null}
    </>
  )

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button className={classes} type={type} disabled={loading || props.disabled} {...props}>
      {content}
    </button>
  )
}

export default Button
