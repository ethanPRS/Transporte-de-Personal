'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import styles from './About.module.css';

const pillars = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.35C17.25 23.15 21 18.25 21 13V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="rgba(31,47,230,0.1)"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Seguridad primero',
    desc: 'Conductores certificados, vehículos con mantenimiento preventivo y protocolos de seguridad en cada ruta.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Puntualidad garantizada',
    desc: 'Comprometidos con el horario de tu empresa. Llegamos antes para que tu equipo nunca se retrase.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="10" width="20" height="10" rx="2" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <path d="M6 10V7a6 6 0 0 1 12 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: 'Flota moderna',
    desc: 'Unidades equipadas con aire acondicionado, WiFi y GPS en tiempo real para seguimiento de rutas.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="rgba(31,47,230,0.1)"/>
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="rgba(31,47,230,0.1)"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Operadores profesionales',
    desc: 'Personal capacitado, uniforme y con actitud de servicio. Tu equipo viaja con conductores de confianza.',
  },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="nosotros" className={`section-padding ${styles.about}`} aria-label="Nosotros" ref={ref}>
      <div className={`container ${styles.grid}`}>
        {/* Image side */}
        <motion.div
          className={styles.imageCol}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className={styles.imageFrame}>
            <Image
              src="/fleet-about.png"
              alt="Conductor profesional de SALVI junto a flota de vehículos corporativos"
              width={560}
              height={600}
              className={styles.img}
            />
            <div className={styles.imageAccent} aria-hidden="true" />
            {/* Experience badge */}
            <motion.div
              className={styles.expBadge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <span className={styles.expNum}>+10</span>
              <span className={styles.expText}>Años de experiencia</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Text side */}
        <div className={styles.textCol}>
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Nuestra historia
          </motion.span>

          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Tu aliado confiable en{' '}
            <span className="text-gradient">movilidad corporativa</span>
          </motion.h2>

          <motion.p
            className={styles.narrative}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            En SALVI entendemos que el tiempo de tu equipo es valioso. Por eso, desde nuestra
            fundación hemos operado con una sola misión: llevar a cada persona a su destino
            con seguridad, puntualidad y comodidad, todos los días.
          </motion.p>
          <motion.p
            className={styles.narrative}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Operamos en Monterrey y la zona norte de México, atendiendo a empresas de todos
            los tamaños y parques industriales de la región, con flotas modernas y conductores
            profesionales certificados.
          </motion.p>

          <motion.ul
            className={styles.pillars}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            role="list"
          >
            {pillars.map((p, i) => (
              <motion.li
                key={p.title}
                className={styles.pillar}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
              >
                <div className={styles.pillarIcon}>{p.icon}</div>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.desc}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
