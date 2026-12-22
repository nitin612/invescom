import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }))
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [pathname, hash])
  return null
}

// Adds .is-in to [data-reveal] elements as they enter the viewport.
function RevealObserver() {
  const { pathname } = useLocation()
  useEffect(() => {
    const pending = () => document.querySelectorAll('[data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      pending().forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    pending().forEach((el) => io.observe(el))
    // Elements rendered later (conditional sections, hot reloads) would otherwise stay hidden.
    const mo = new MutationObserver(() => pending().forEach((el) => io.observe(el)))
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [pathname])
  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollManager />
      <RevealObserver />
      <Header compact={pathname !== '/'} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
