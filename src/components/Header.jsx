// Header.jsx — Mobile navigation header with animated menu drawer
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SECTIONS } from '../sections'
import { scrollToTarget } from '../hooks/useLenis'
import styles from './Header.module.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(prev => !prev)
  }

  const handleNavClick = (id) => {
    setIsOpen(false)
    document.body.classList.remove('menu-open')
    scrollToTarget(id)
  }

  // Prevent background scrolling when menu drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open')
    } else {
      document.body.classList.remove('menu-open')
    }
    const onKey = (e) => { if (e.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  return (
    <>
      <header className={styles.header}>
        <a
          href="#hero"
          className={styles.logo}
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('hero')
          }}
        >
          Mayank Khandelwal
        </a>

        <button
          className={`${styles.menuBtn} ${isOpen ? styles.menuBtnOpen : ''}`}
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          <span className={styles.line} />
          <span className={styles.line} />
          <span className={styles.line} />
        </button>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.drawer}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className={styles.navList}>
              {SECTIONS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className={styles.navItem}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.id)
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.3 }}
                >
                  <span className={styles.navText}>{item.label}</span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
