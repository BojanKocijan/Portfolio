import { createContext, useContext, useLayoutEffect, useSyncExternalStore, type ReactNode } from 'react'
import { LazyMotion, MotionConfig } from 'framer-motion'

type MotionSetting = 'system' | 'on' | 'off'
const KEY = 'portfolio_motion'
const QUERY = '(prefers-reduced-motion: reduce)'
const listeners = new Set<() => void>()

function readMotionOn() {
  try {
    const setting = localStorage.getItem(KEY)
    if (setting === 'on' || setting === 'off') return setting === 'on'
  } catch { /* browser storage may be unavailable */ }
  return typeof window !== 'undefined' && !window.matchMedia(QUERY).matches
}

function notify() { listeners.forEach(listener => listener()) }

function subscribe(listener: () => void) {
  listeners.add(listener)
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', listener)
    window.removeEventListener('storage', listener)
  }
}

/** Future settings can use this one switch; the default follows the device. */
export function setMotionSetting(setting: MotionSetting) {
  try {
    if (setting === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, setting)
  } catch { /* keep following the device if persistence fails */ }
  notify()
}

const MotionOn = createContext(true)
export const useMotionOn = () => useContext(MotionOn)
const loadFeatures = () => import('./motionFeatures').then(module => module.default)

export function MotionRoot({ children }: { children: ReactNode }) {
  const on = useSyncExternalStore(subscribe, readMotionOn, () => false)
  useLayoutEffect(() => {
    if (on) document.documentElement.removeAttribute('data-motion')
    else document.documentElement.setAttribute('data-motion', 'off')
  }, [on])
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion={on ? 'never' : 'always'}>
        <MotionOn.Provider value={on}>{children}</MotionOn.Provider>
      </MotionConfig>
    </LazyMotion>
  )
}
