import { useEffect, useState } from 'react'

// Bagian halaman yang sedang dibaca, untuk menandai menu di navbar.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = ids.filter(
        (id) => document.getElementById(id).getBoundingClientRect().top <= 160,
      )
      setActive(atBottom ? ids.at(-1) : (passed.at(-1) ?? ids[0]))
    }

    const frame = requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
