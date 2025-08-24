// src/components/Header/Header.js
import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [headerStyle, setHeaderStyle] = useState(styles.headerOnDark);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      const lightSections = document.querySelectorAll('#analyzer, #services, #work');
      let onLightBg = false;

      lightSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom >= 80) { // 80px is approx header height
          onLightBg = true;
        }
      });

      if (window.scrollY > 50) {
        setHeaderStyle(onLightBg ? styles.headerOnLight : styles.headerScrolledDark);
      } else {
        setHeaderStyle(onLightBg ? styles.headerOnLight : styles.headerOnDark);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.headerBase} ${headerStyle}`}>
      <a href="/" className={styles.logoLink}>
        <svg className={styles.logoIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 14H3C2.44772 14 2 13.5523 2 13V5C2 4.44772 2.44772 4 3 4H21C21.5523 4 22 4.44772 22 5V13C22 13.5523 21.5523 14 21 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 8H6.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 8H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 20L17 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 14V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className={styles.logoText}>PixelPop</span>
      </a>
      <nav className={styles.desktopNav}>
        <a href='#services'>Services</a>
        <a href='#work'>Work</a>
        <a href='#contact'>Contact</a>
      </nav>
      <div className={styles.desktopCallToAction}>
        <a href='https://calendly.com/pixel-pop-digital' target="_blank" rel="noopener noreferrer" className={styles.bookCallBtn}>Book Call</a>
      </div>
      <button onClick={toggleMenu} className={styles.menuBtn} aria-label='Open navigation menu'>
        <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor' className={styles.menuIcon}><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' /></svg>
      </button>
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}>
        <a href='#services' onClick={closeMenu}>Services</a>
        <a href='#work' onClick={closeMenu}>Work</a>
        <a href='#contact' onClick={closeMenu}>Contact</a>
        <a href='https://calendly.com/pixel-pop-digital' target="_blank" rel="noopener noreferrer" className={styles.bookCallBtn} onClick={closeMenu}>Book Call</a>
      </div>
    </header>
  );
};

export default Header;
