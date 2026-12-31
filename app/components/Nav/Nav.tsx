import { useLayoutEffect, useRef } from 'react'
import { profile } from '../../content'
import { Bar, Header } from './Nav.styles'

export function Nav() {
  const header = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const element = header.current
    if (!element) return
    const root = document.documentElement.style
    const property = '--portfolio-nav-offset'
    const previous = root.getPropertyValue(property)
    // The safe area is physically part of the header. Scroll snap and deck height
    // use exactly its measured height, not a second independently guessed inset.
    const measure = () => {
      const height = Math.ceil(element.getBoundingClientRect().height)
      if (height > 0) root.setProperty(property, `${height}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      observer.disconnect()
      if (previous) root.setProperty(property, previous)
      else root.removeProperty(property)
    }
  }, [])
  return (
    <Header ref={header} data-portfolio-nav>
      <Bar aria-label="Primary">
        <a href="#top">{profile.name}</a>
        <div>
          <a href="#work">Work</a>
          <a href="#journey">Journey</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </Bar>
    </Header>
  )
}
