import { ArrowRight } from 'lucide-react'

const VARIANTS = {
  primary: 'btn-primary',
  dark: 'btn-dark',
  light: 'btn-light',
  'outline-dark': 'btn-outline-dark',
  'outline-light': 'btn-outline-light',
}

function Content({ children, icon: Icon }) {
  return (
    <>
      <span className="relative z-10">{children}</span>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="relative z-10 h-[18px] w-[18px] transition-transform duration-300 ease-smooth group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      )}
    </>
  )
}

export function ButtonLink({ href, variant = 'primary', icon = ArrowRight, children, className = '', ...rest }) {
  return (
    <a href={href} className={`group ${VARIANTS[variant] || VARIANTS.primary} ${className}`} {...rest}>
      <Content icon={icon}>{children}</Content>
    </a>
  )
}

export function Button({ variant = 'primary', icon = ArrowRight, children, className = '', type = 'button', ...rest }) {
  return (
    <button type={type} className={`group ${VARIANTS[variant] || VARIANTS.primary} ${className}`} {...rest}>
      <Content icon={icon}>{children}</Content>
    </button>
  )
}

export default ButtonLink
