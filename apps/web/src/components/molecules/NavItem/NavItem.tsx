import { Link } from 'react-router-dom'
import { Icon } from '../../atoms/Icon'

interface NavItemProps {
  icon: string
  label: string
  to?: string
  active?: boolean
}

export function NavItem({ icon, label, to, active = false }: NavItemProps) {
  const colorClass = active ? 'text-white' : 'text-cc-gray'
  const content = (
    <>
      <Icon name={icon} className="text-[32px]" />
      <span className="text-[22px]">{label}</span>
    </>
  )

  if (!to) {
    return (
      <span
        aria-disabled="true"
        className={`flex flex-col items-center gap-2 px-4 py-2 text-center opacity-60 ${colorClass}`}
      >
        {content}
      </span>
    )
  }

  return (
    <Link to={to} className={`flex flex-col items-center gap-2 px-4 py-2 text-center no-underline ${colorClass}`}>
      {content}
    </Link>
  )
}

export default NavItem
