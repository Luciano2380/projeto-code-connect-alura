interface AuthBannerProps {
  bannerSrc: string
  bannerAlt?: string
  logoSrc?: string
}

export function AuthBanner({
  bannerSrc,
  bannerAlt = 'Imagem de apresentação',
  logoSrc = '/Logo.svg',
}: AuthBannerProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-l-2xl">
      {/* Banner image */}
      <img
        src={bannerSrc}
        alt={bannerAlt}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark gradient overlay at bottom for logo legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Logo at bottom-left */}
      {logoSrc && (
        <div className="absolute bottom-6 left-6">
          <img src={logoSrc} alt="Code Connect" width={128} height={40} />
        </div>
      )}
    </div>
  )
}

export default AuthBanner
