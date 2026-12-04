import { createContext, useContext } from 'react'

export interface SharedRect {
  top: number
  left: number
  width: number
  height: number
  slug: string
}

export interface TransitionContextValue {
  captureCardRect: (el: HTMLElement | null, slug: string) => void
  consumeCardRect: (slug: string) => SharedRect | null
}

export const TransitionContext = createContext<TransitionContextValue>({
  captureCardRect: () => {},
  consumeCardRect: () => null,
})

export function useFlipTransition() {
  return useContext(TransitionContext)
}
