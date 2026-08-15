import { Link, useLocation } from 'react-router-dom'
import { Icon } from '../../atoms/Icon'
import { NavItem } from '../../molecules/NavItem'
import { useCurrentUser } from '../../../hooks/useCurrentUser'

export function Sidebar() {
  const location = useLocation()
  const { isLoggedIn, logout } = useCurrentUser()
  const isFeedActive = location.pathname.startsWith('/posts')

  return (
    <aside className="flex flex-col items-center gap-20 w-[177px] shrink-0 rounded-lg bg-cc-panel px-4 py-10">
      <Link to="/posts" aria-label="Ir para o feed">
        <img src="/Logo.svg" alt="Code Connect" width={128} height={40} />
      </Link>

      <nav className="flex flex-col items-center gap-10 w-full">
        <Link
          to="/posts/novo"
          className="flex items-center justify-center gap-2 w-full rounded-lg border border-cc-accent px-4 py-3 text-[22px] font-semibold text-cc-accent no-underline"
        >
          Publicar
        </Link>

        <NavItem icon="feed" label="Feed" to="/posts" active={isFeedActive} />
        <NavItem icon="account_circle" label="Perfil" />
        <NavItem icon="info" label="Sobre nós" />

        {isLoggedIn ? (
          <button
            type="button"
            onClick={logout}
            className="flex flex-col items-center gap-2 px-4 py-2 text-center text-cc-gray bg-transparent border-none cursor-pointer"
          >
            <Icon name="logout" className="text-[32px]" />
            <span className="text-[22px]">Sair</span>
          </button>
        ) : (
          <NavItem icon="login" label="Entrar" to="/login" />
        )}
      </nav>
    </aside>
  )
}

export default Sidebar
