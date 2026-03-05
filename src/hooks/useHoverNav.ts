import { useRef } from 'react'

export const useHoverNav = (id: string) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  return {
    onMouseEnter: () => {
      timer.current = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    },
    onMouseLeave: () => {
      if (timer.current) clearTimeout(timer.current)
    },
  }
}
