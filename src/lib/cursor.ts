export type CursorVariant = 'default' | 'view' | 'link' | 'drag' | 'hidden'

export function setCursor(variant: CursorVariant, text?: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('update-cursor', {
        detail: { variant, text },
      })
    )
  }
}
