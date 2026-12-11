import { gsap } from 'gsap'

// Port of the v1 hover-image effect: an image follows the cursor over each
// [data-img] cell, tilting and brightening with mouse speed.

const map = (x: number, a: number, b: number, c: number, d: number) => ((x - a) * (d - c)) / (b - a) + c
const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b
const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max)

type Prop = { previous: number; current: number }

export function initFloatingImages(container: Element | null) {
  if (!container) return null
  let mouse = { x: 0, y: 0 }
  let cache = { x: 0, y: 0 }
  let direction = { x: 0, y: 0 }
  const onMove = (e: MouseEvent) => {
    mouse = { x: e.clientX, y: e.clientY }
  }
  window.addEventListener('mousemove', onMove)

  const cleanups: (() => void)[] = []

  container.querySelectorAll<HTMLElement>('[data-img]').forEach((el) => {
    const reveal = document.createElement('div')
    reveal.className = 'hover-reveal'
    const inner = document.createElement('div')
    inner.className = 'hover-reveal__inner'
    const img = document.createElement('div')
    img.className = 'hover-reveal__img'
    img.style.backgroundImage = `url(${el.dataset.img})`
    inner.appendChild(img)
    reveal.appendChild(inner)
    el.appendChild(reveal)

    const props: Record<'tx' | 'ty' | 'rotation' | 'brightness', Prop> = {
      tx: { previous: 0, current: 0 },
      ty: { previous: 0, current: 0 },
      rotation: { previous: 0, current: 0 },
      brightness: { previous: 1, current: 1 },
    }
    let first = false
    let raf: number | undefined
    let bounds = { el: el.getBoundingClientRect(), reveal: reveal.getBoundingClientRect() }

    const render = () => {
      raf = undefined
      if (first) bounds = { el: el.getBoundingClientRect(), reveal: reveal.getBoundingClientRect() }
      const distance = clamp(Math.abs(cache.x - mouse.x), 0, 100)
      direction = { x: cache.x - mouse.x, y: cache.y - mouse.y }
      cache = { ...mouse }
      props.tx.current = Math.abs(mouse.x - bounds.el.left) - bounds.reveal.width / 2
      props.ty.current = Math.abs(mouse.y - bounds.el.top) - bounds.reveal.height / 2
      props.rotation.current = first ? 0 : map(distance, 0, 100, 0, direction.x < 0 ? 60 : -60)
      props.brightness.current = first ? 1 : map(distance, 0, 100, 1, 2)
      for (const p of Object.values(props)) p.previous = first ? p.current : lerp(p.previous, p.current, 0.08)
      gsap.set(reveal, {
        x: props.tx.previous,
        y: props.ty.previous,
        rotation: props.rotation.previous,
        filter: `brightness(${props.brightness.previous})`,
      })
      first = false
      raf = requestAnimationFrame(render)
    }

    const enter = () => {
      first = true
      gsap.killTweensOf([inner, img])
      gsap
        .timeline({ onStart: () => { reveal.style.opacity = '1'; gsap.set(el, { zIndex: 100 }) } })
        .fromTo(inner, { x: direction.x < 0 ? '-100%' : '100%' }, { x: '0%', duration: 0.2, ease: 'sine.out' }, 0)
        .fromTo(img, { x: direction.x < 0 ? '100%' : '-100%' }, { x: '0%', duration: 0.2, ease: 'sine.out' }, 0)
      if (!raf) raf = requestAnimationFrame(render)
    }
    const leave = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = undefined
      gsap.killTweensOf([inner, img])
      gsap
        .timeline({ onStart: () => { gsap.set(el, { zIndex: 1 }) }, onComplete: () => { gsap.set(reveal, { opacity: 0 }) } })
        .to(inner, { x: direction.x < 0 ? '100%' : '-100%', duration: 0.2, ease: 'sine.out' }, 0)
        .to(img, { x: direction.x < 0 ? '-100%' : '100%', duration: 0.2, ease: 'sine.out' }, 0)
    }

    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)
    cleanups.push(() => {
      if (raf) cancelAnimationFrame(raf)
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
      reveal.remove()
    })
  })

  return {
    destroy() {
      window.removeEventListener('mousemove', onMove)
      cleanups.forEach((fn) => fn())
    },
  }
}
