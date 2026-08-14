import { SocialButton } from '../../atoms/SocialButton'

interface SocialLoginGroupProps {
  onGithubClick?: () => void
  onGoogleClick?: () => void
}

export function SocialLoginGroup({ onGithubClick, onGoogleClick }: SocialLoginGroupProps) {
  return (
    <div className="flex items-center justify-center gap-8">
      <SocialButton
        iconSrc="/Github.png"
        iconAlt="Logo do Github"
        label="Github"
        onClick={onGithubClick}
      />
      <SocialButton
        iconSrc="/google.svg"
        iconAlt="Logo do Google"
        label="Gmail"
        onClick={onGoogleClick}
      />
    </div>
  )
}

export default SocialLoginGroup
