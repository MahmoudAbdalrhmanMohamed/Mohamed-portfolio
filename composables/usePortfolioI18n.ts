import { PROFILE_DATA, type Locale, type ProfileContent } from '../data/profile'

export {
  PORTFOLIO_ROUTE_KEY,
  PORTFOLIO_TOAST_KEY,
  normalizePortfolioLocale,
  resolveLocaleFromPath,
  resolveRouteKeyFromPath
} from '../shared/route-utils'

/** Returns the localized portfolio content dictionary entry for a locale. */
export function getProfileContent(locale: Locale): ProfileContent {
  return PROFILE_DATA[locale]
}

/** Copies text safely and reports user-facing toast confirmation. */
export async function copyTextWithToast(
  text: string,
  feedbackMessage: string,
  toastRef: { value: string }
): Promise<boolean> {
  if (typeof navigator === 'undefined' || typeof document === 'undefined') return false

  let copied = false
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text)
      copied = true
    }
  } catch {
    copied = false
  }

  if (!copied) {
    try {
      const helper = document.createElement('textarea')
      helper.value = text
      helper.setAttribute('readonly', '')
      helper.style.position = 'fixed'
      helper.style.opacity = '0'
      document.body.appendChild(helper)
      helper.select()
      copied = document.execCommand('copy')
      document.body.removeChild(helper)
    } catch {
      copied = false
    }
  }

  if (copied) {
    toastRef.value = feedbackMessage
    globalThis.setTimeout(() => {
      if (toastRef.value === feedbackMessage) {
        toastRef.value = ''
      }
    }, 2600)
  }
  return copied
}
