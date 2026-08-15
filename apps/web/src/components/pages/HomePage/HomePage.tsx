import { Button } from '../../atoms/Button'
import { useAuth } from '../../../hooks/useAuth'

export function HomePage() {
  const { user, isLoading, logout } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-10 py-10">
        <p className="text-cc-muted text-sm">Carregando...</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-6 px-10 py-10 bg-cc-card border border-cc-border rounded-2xl min-w-80">
        <p className="text-2xl font-bold text-cc-text m-0">
          Bem-vindo(a), {user?.name}!
        </p>
        <p className="text-cc-muted text-sm m-0">{user?.email}</p>
        <Button variant="ghost" onClick={logout} className="max-w-40">
          Sair
        </Button>
      </div>
    </div>
  )
}

export default HomePage
