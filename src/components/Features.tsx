'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Features.module.css';

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Puntualidad garantizada',
    desc: 'Nos comprometemos con los horarios de tu empresa. Tolerancia cero a los retrasos en todas nuestras rutas.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="rgba(31,47,230,0.1)"/>
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Conductores profesionales',
    desc: 'Personal capacitado, uniformado y con amplia experiencia. Verificados y certificados para tu tranquilidad.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="1" y="12" width="22" height="8" rx="2" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <path d="M5 12V9a7 7 0 0 1 14 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="5" cy="20" r="2" fill="currentColor"/>
        <circle cx="19" cy="20" r="2" fill="currentColor"/>
      </svg>
    ),
    title: 'Unidades cómodas y seguras',
    desc: 'Flota moderna con aire acondicionado, asientos ergonómicos, GPS y mantenimiento preventivo constante.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    title: 'Cobertura empresarial',
    desc: 'Atendemos empresas de todos los sectores en Monterrey, parques industriales y zona norte de México.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <circle cx="19" cy="5" r="2" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <circle cx="12" cy="19" r="2" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <path d="M5 7v6a7 7 0 0 0 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M19 7v6a7 7 0 0 1-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Rutas optimizadas',
    desc: 'Diseñamos rutas eficientes para minimizar tiempos de traslado y maximizar la comodidad de tu equipo.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.72 3.35 2 2 0 0 1 3.7 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.69c1.285 2.35 3.054 4.37 5.18 5.69l1.06-1.06a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
      </svg>
    ),
    title: 'Atención personalizada',
    desc: 'Un ejecutivo de cuenta dedicado a tu empresa. Respuesta rápida y soporte 24/7 vía WhatsApp.',
  },
];

export default function Features() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="beneficios" className={`section-padding ${styles.features}`} aria-label="Beneficios" ref={ref}>
      <div className="container">
        <div className={styles.header}>
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Por qué elegirnos
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Todo lo que tu empresa{' '}
            <span className="text-gradient">necesita</span>
          </motion.h2>
          <motion.p
            className={`section-subtitle ${styles.subtitle}`}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Combinamos tecnología, profesionalismo y compromiso para ofrecer el mejor servicio
            de transporte corporativo en Monterrey.
          </motion.p>
        </div>

        <ul className={styles.grid} role="list">
          {features.map((feat, i) => (
            <motion.li
              key={feat.title}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            >
              <div className={styles.iconWrap}>{feat.icon}</div>
              <h3 className={styles.cardTitle}>{feat.title}</h3>
              <p className={styles.cardDesc}>{feat.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
