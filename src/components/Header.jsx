// Header.jsx — Mobile navigation header with animated menu drawer
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { id: 'hero',       num: '01', label: 'INTRO' },
  { id: 'experience', num: '02', label: 'EXPERIENCE' },
  { id: 'projects',   num: '03', label: 'PROJECTS' },
  { id: 'stack',      num: '04', label: 'TOOLS' },
  { id: 'skills',     num: '05', label: 'SKILLS' },
  { id: 'contact',    num: '06', label: 'CONTACT' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(prev => !prev)
  }

  const handleNavClick = (id) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Prevent background scrolling when menu drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open')
    } else {
      document.body.classList.remove('menu-open')
    }
    return () => {
      document.body.classList.remove('menu-open')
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
          <span className={styles.logoDot} />
          MAYANK KHANDELWAL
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
              {NAV_ITEMS.map((item, idx) => (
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span className={styles.navNum}>{item.num}</span>
                    <span className={styles.navText}>{item.label}</span>
                  </div>
                  <span className={styles.navArrow}>→</span>
                </motion.a>
              ))}
            </nav>

            <div className={styles.drawerFooter}>
              <div className={styles.drawerFooterText}>
                AI VIDEO SPECIALIST &amp; CREATIVE MANAGER
              </div>
              <div className={styles.drawerFooterSub}>
                Mayank Khandelwal — Portfolio 2026
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
