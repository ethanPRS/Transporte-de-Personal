'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Services.module.css';

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1"/>
        <polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    badge: 'Más popular',
    title: 'Transporte Corporativo',
    desc: 'Servicio personalizado para empresas que requieren traslado diario de colaboradores entre sus instalaciones y zonas residenciales.',
    highlights: ['Rutas fijas y dinámicas', 'Seguimiento en tiempo real', 'Reporte de viajes mensual'],
    accent: 'var(--color-primary)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="1" y="12" width="22" height="8" rx="2" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1"/>
        <path d="M5 12V9a7 7 0 0 1 14 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="5" cy="20" r="2" fill="currentColor"/>
        <circle cx="19" cy="20" r="2" fill="currentColor"/>
        <path d="M9 12l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    badge: null,
    title: 'Shuttle de Empleados',
    desc: 'Sistema de shuttle para grupos de trabajadores con rutas optimizadas, múltiples paradas y horarios flexibles adaptados a tus turnos.',
    highlights: ['Múltiples turnos', 'Hasta 20 pasajeros por unidad', 'Escalable según demanda'],
    accent: 'var(--color-secondary)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1"/>
        <circle cx="19" cy="5" r="2" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1"/>
        <circle cx="12" cy="19" r="2" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1"/>
        <path d="M5 7v6a7 7 0 0 0 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M19 7v6a7 7 0 0 1-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="7" y1="5" x2="17" y2="5" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    badge: null,
    title: 'Rutas a Parques Industriales',
    desc: 'Especialistas en transporte hacia los principales parques industriales de Monterrey y zona norte: FINSA, Stiva, Interpuerto y más.',
    highlights: ['Cobertura zona norte', 'Acceso a parques industriales', 'Coordinación con RRHH'],
    accent: 'var(--color-primary)',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1"/>
        <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    badge: null,
    title: 'Transporte Especial',
    desc: 'Soluciones a medida para eventos corporativos, visitas de clientes, transferencias aeroportuarias y necesidades puntuales.',
    highlights: ['Traslados aeropuerto', 'Eventos corporativos', 'Visitas de clientes VIP'],
    accent: 'var(--color-secondary)',
  },
];

export default function Services({ onQuoteClick }: { onQuoteClick: () => void }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="servicios" className={`section-padding ${styles.services}`} aria-label="Servicios" ref={ref}>
      <div className="container">
        <div className={styles.header}>
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Nuestros servicios
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Una solución para{' '}
            <span className="text-gradient">cada empresa</span>
          </motion.h2>
          <motion.p
            className={`section-subtitle ${styles.subtitle}`}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Diseñamos nuestros servicios para adaptarse a las operaciones y necesidades específicas de tu organización.
          </motion.p>
        </div>

        <ul className={styles.grid} role="list">
          {services.map((svc, i) => (
            <motion.li
              key={svc.title}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              style={{ '--accent': svc.accent } as React.CSSProperties}
            >
              {svc.badge && (
                <span className={styles.badge}>{svc.badge}</span>
              )}
              <div className={styles.iconWrap}>{svc.icon}</div>
              <h3 className={styles.cardTitle}>{svc.title}</h3>
              <p className={styles.cardDesc}>{svc.desc}</p>
              <ul className={styles.highlights} role="list">
                {svc.highlights.map((h) => (
                  <li key={h} className={styles.highlight}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <circle cx="7" cy="7" r="6" fill="rgba(31,47,230,0.1)"/>
                      <path d="M4.5 7l2 2 3-3" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>
              <button
                className={styles.cta}
                onClick={onQuoteClick}
                aria-label={`Solicitar información sobre ${svc.title}`}
              >
                Solicitar información
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7H11.5M11.5 7L8.5 4M11.5 7L8.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
