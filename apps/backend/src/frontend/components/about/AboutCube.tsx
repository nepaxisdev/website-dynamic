'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { Icon } from '../Icon'

gsap.registerPlugin(ScrollTrigger)

// Ported from v1's homepage cube: it orbits on its own, scrolling nudges the orbit,
// and pointer/touch over it takes direct control until released.
const ORBIT_SPEED = 0.0005
const ORBIT_RADIUS_X = 150
const ORBIT_RADIUS_Y = 100
const STABILITY_THRESHOLD = 0.001
const INTERACTION_ROTATION = 300
const LERP_FACTOR = 0.05
const SCROLL_DAMPENING = 0.1

const FACES = [
  { side: 'right', text: 'Web & Mobile Apps' },
  { side: 'front', text: 'AI & Automation' },
  { side: 'left', text: 'Cloud & DevOps' },
  { side: 'back', text: 'Digital Marketing' },
  { side: 'top', text: 'Custom Software' },
] as const

export function AboutCube() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cubeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const cube = cubeRef.current
    if (!container || !cube) return

    let rotateX = 0
    let rotateY = 0
    let animationTime = 0
    let scrollProgress = 0
    let interacting = false
    const offset = { x: 0, y: 0 }
    let offsetTween: gsap.core.Tween | null = null

    const apply = (rx: number, ry: number) => {
      if (Math.abs(rx - rotateX) < STABILITY_THRESHOLD && Math.abs(ry - rotateY) < STABILITY_THRESHOLD && !interacting) return
      rotateX = rx
      rotateY = ry
      cube.style.transform = `rotateX(${ry}deg) rotateY(${rx}deg) translateZ(0)`
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      // A still, readable three-quarter view
      cube.style.transform = 'rotateX(-24deg) rotateY(-38deg)'
      return
    }

    const fromPointer = (x: number, y: number) => {
      const r = container.getBoundingClientRect()
      apply(((x - r.left) / r.width - 0.5) * INTERACTION_ROTATION, -((y - r.top) / r.height - 0.5) * INTERACTION_ROTATION)
    }

    const loop = (_t: number, delta: number) => {
      if (interacting) return
      animationTime = gsap.utils.interpolate(animationTime, scrollProgress * 100 * SCROLL_DAMPENING, LERP_FACTOR)
      if (!offsetTween || !offsetTween.isActive()) animationTime += ORBIT_SPEED * delta
      apply(Math.cos(animationTime) * ORBIT_RADIUS_X + offset.x, Math.sin(animationTime) * ORBIT_RADIUS_Y + offset.y)
    }

    const enter = () => {
      offsetTween?.kill()
      offset.x = 0
      offset.y = 0
      interacting = true
    }
    const leave = () => {
      // Ease from where the pointer left it back onto the orbit
      offset.x = rotateX - Math.cos(animationTime) * ORBIT_RADIUS_X
      offset.y = rotateY - Math.sin(animationTime) * ORBIT_RADIUS_Y
      interacting = false
      offsetTween = gsap.to(offset, { x: 0, y: 0, duration: 0.5, ease: 'power2.out', onComplete: () => (offsetTween = null) })
    }
    const mouseMove = (e: MouseEvent) => interacting && fromPointer(e.clientX, e.clientY)
    const touchMove = (e: TouchEvent) => {
      if (!interacting || e.touches.length !== 1) return
      e.preventDefault()
      fromPointer(e.touches[0].clientX, e.touches[0].clientY)
    }

    container.addEventListener('mousemove', mouseMove)
    container.addEventListener('mouseenter', enter)
    container.addEventListener('mouseleave', leave)
    container.addEventListener('touchstart', enter, { passive: true })
    container.addEventListener('touchmove', touchMove, { passive: false })
    container.addEventListener('touchend', leave, { passive: true })

    const st = ScrollTrigger.create({
      trigger: container.closest('section') ?? container,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        scrollProgress = self.progress
      },
    })
    gsap.ticker.add(loop)

    return () => {
      gsap.ticker.remove(loop)
      st.kill()
      offsetTween?.kill()
      container.removeEventListener('mousemove', mouseMove)
      container.removeEventListener('mouseenter', enter)
      container.removeEventListener('mouseleave', leave)
      container.removeEventListener('touchstart', enter)
      container.removeEventListener('touchmove', touchMove)
      container.removeEventListener('touchend', leave)
    }
  }, [])

  return (
    <div className="cube-container" aria-hidden="true" ref={containerRef}>
      <div className="cube" ref={cubeRef}>
        <div className="cube-face bottom">
          <Icon name="logo-icon" size={53} />
        </div>
        {FACES.map((f) => (
          <div key={f.side} className={`cube-face ${f.side}`}>
            <span>{f.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
