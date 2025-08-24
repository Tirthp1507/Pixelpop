// src/components/Hero/Hero.js
import React from 'react';
import styles from './Hero.module.css';
import useRevealOnScroll from '../../hooks/useRevealOnScroll';

const Hero = () => {
  const [heroRef] = useRevealOnScroll();

  return (
    <section className={styles.heroSection}>
      <div className={styles.overlay}></div>
      <div className={`${styles.content} reveal`} ref={heroRef}>
        <h1 className={styles.title}>Your Digital Partner</h1>
        <p className={styles.subtitle}>Expert design, development, and digital marketing services</p>
        <div className={styles.buttonGroup}>
          <a href='https://calendly.com/pixel-pop-digital' target="_blank" rel="noopener noreferrer" className={`${styles.button} ${styles.primaryButton}`}>Book Call</a>
          <a href='#services' className={`${styles.button} ${styles.secondaryButton}`}>See Services</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
