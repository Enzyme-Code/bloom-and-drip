const DESKTOP_QUERY = '(min-width: 768px)'

let mql: MediaQueryList | null = null

/** Reactive Tailwind `md:` (>= 768px) matcher so heavy desktop/mobile variants don't mount twice. */
export function useIsDesktop() {
  const isDesktop = useState('is-desktop', () =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_QUERY).matches : true
  )

  if (typeof window !== 'undefined' && !mql) {
    mql = window.matchMedia(DESKTOP_QUERY)
    isDesktop.value = mql.matches
    mql.addEventListener('change', (e) => {
      isDesktop.value = e.matches
    })
  }

  return isDesktop
}
