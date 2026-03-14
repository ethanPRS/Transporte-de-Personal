'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Hero.module.css';

interface HeroProps {
  onQuoteClick: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Hero({ onQuoteClick }: HeroProps) {
  return (
    <section id="inicio" className={styles.hero} aria-label="Sección principal">
      {/* Background Route Lines */}
      <div className={styles.routeLines} aria-hidden="true">
        <svg viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <path d="M-100 400 Q300 200 700 350 Q1100 500 1600 300" stroke="#1F2FE6" strokeWidth="1.5" strokeOpacity="0.08" fill="none" strokeDasharray="8 6" />
          <path d="M-50 500 Q400 250 800 400 Q1200 550 1650 350" stroke="#A033C8" strokeWidth="1" strokeOpacity="0.06" fill="none" strokeDasharray="6 8" />
          <path d="M200 100 Q600 300 1000 150 Q1300 50 1500 200" stroke="#1F2FE6" strokeWidth="1" strokeOpacity="0.06" fill="none" strokeDasharray="4 8" />
          <circle cx="700" cy="350" r="6" fill="#1F2FE6" fillOpacity="0.15" />
          <circle cx="300" cy="220" r="4" fill="#F4C400" fillOpacity="0.5" />
          <circle cx="1100" cy="490" r="4" fill="#A033C8" fillOpacity="0.2" />
          <circle cx="1000" cy="155" r="4" fill="#1F2FE6" fillOpacity="0.12" />
        </svg>
      </div>

      <div className={`container ${styles.content}`}>
        {/* Left column – text */}
        <div className={styles.textCol}>
          <motion.span
            className={`section-label ${styles.badge}`}
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
          >
            Transporte Corporativo
          </motion.span>

          <motion.h1
            className={styles.headline}
            initial="hidden"
            animate="visible"
            custom={0.15}
            variants={fadeUp}
          >
            Transporte de personal{' '}
            <span className="text-gradient">seguro y puntual</span>
            {' '}para tu empresa
          </motion.h1>

          <motion.p
            className={styles.subheadline}
            initial="hidden"
            animate="visible"
            custom={0.3}
            variants={fadeUp}
          >
            SALVI conecta a tu equipo con su destino todos los días con transporte
            confiable, cómodo y eficiente.{' '}
            <strong style={{ color: 'var(--color-text-primary)' }}>Contigo a todas partes.</strong>
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial="hidden"
            animate="visible"
            custom={0.45}
            variants={fadeUp}
          >
            <button
              className="btn btn-primary"
              onClick={onQuoteClick}
              aria-label="Solicitar cotización de transporte de personal"
            >
              Solicitar cotización
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <a
              href="#servicios"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Conocer servicios
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            className={styles.trustBadges}
            initial="hidden"
            animate="visible"
            custom={0.6}
            variants={fadeUp}
          >
            <div className={styles.badge2}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.35C17.25 23.15 21 18.25 21 13V7L12 2Z" stroke="var(--color-primary)" strokeWidth="2" strokeLinejoin="round" fill="rgba(31,47,230,0.08)"/>
                <path d="M9 12l2 2 4-4" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Viajes seguros</span>
            </div>
            <div className={styles.badge2}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="var(--color-primary)" strokeWidth="2" fill="rgba(31,47,230,0.08)"/>
                <path d="M12 7v5l3 3" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>100% puntual</span>
            </div>
            <div className={styles.badge2}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" fill="rgba(31,47,230,0.08)"/>
                <circle cx="9" cy="7" r="4" stroke="var(--color-primary)" strokeWidth="2" fill="rgba(31,47,230,0.08)"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>+50 empresas</span>
            </div>
          </motion.div>
        </div>

        {/* Right column – van image */}
        <motion.div
          className={styles.imageCol}
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className={styles.imageWrapper}>
            <div className={styles.imageBg} aria-hidden="true" />
            <Image
              src="/hero-van.png"
              alt="Van ejecutiva de SALVI transporte corporativo en movimiento"
              width={620}
              height={480}
              priority
              className={styles.vanImage}
            />
            {/* Floating stat card */}
            <motion.div
              className={styles.floatCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className={styles.floatCardDot} aria-hidden="true" />
              <div>
                <strong>Servicio Activo</strong>
                <span>Rutas disponibles hoy</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-hidden="true"
      >
        <div className={styles.scrollLine} />
        <span>Conoce más</span>
      </motion.div>
    </section>
  );
}
