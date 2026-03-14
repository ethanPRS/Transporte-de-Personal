'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './SocialProof.module.css';

const stats = [
  { value: 50, suffix: '+', label: 'Empresas atendidas' },
  { value: 120, suffix: '+', label: 'Rutas activas' },
  { value: 50000, suffix: '+', label: 'Viajes realizados' },
  { value: 10, suffix: '+', label: 'Años de experiencia' },
];

const testimonials = [
  {
    quote: 'SALVI transformó nuestra logística de personal. La puntualidad y el trato profesional de sus conductores nos han ahorrado conflictos laborales y mejorado el ánimo del equipo.',
    name: 'Roberto Garza',
    role: 'Director de Recursos Humanos',
    company: 'Manufactura del Norte S.A. de C.V.',
    initials: 'RG',
    accentColor: 'var(--color-primary)',
  },
  {
    quote: 'Llevamos 3 años con SALVI y no cambiaríamos nada. Su coordinación con nuestro departamento de RRHH es impecable y el servicio, realmente confiable.',
    name: 'Ana Martínez',
    role: 'Gerente de Operaciones',
    company: 'LogisPark Industrial MTY',
    initials: 'AM',
    accentColor: 'var(--color-secondary)',
  },
  {
    quote: 'Buscábamos un socio de transporte que entendiera los tiempos del sector industrial. SALVI lo entendió desde el primer día. Servicio 10/10.',
    name: 'Carlos Villarreal',
    role: 'Coordinador de Personal',
    company: 'TechZone Parque Industrial',
    initials: 'CV',
    accentColor: 'var(--color-primary)',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (inView && !hasAnimated.current) {
      hasAnimated.current = true;
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
    }
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString('es-MX')}{suffix}
    </span>
  );
}

export default function SocialProof() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="desempeño" className={`${styles.section}`} aria-label="Prueba social y estadísticas" ref={ref}>
      {/* Stats bar */}
      <div className={styles.statsBar}>
        <div className="container">
          <ul className={styles.statsGrid} role="list">
            {stats.map((stat, i) => (
              <motion.li
                key={stat.label}
                className={styles.statItem}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <strong className={styles.statNum}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </strong>
                <span className={styles.statLabel}>{stat.label}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Testimonials */}
      <div className={`section-padding ${styles.testimonialsSection}`}>
        <div className="container">
          <div className={styles.header}>
            <motion.span
              className="section-label"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Lo que dicen nuestros clientes
            </motion.span>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Empresas que{' '}
              <span className="text-gradient">confían en SALVI</span>
            </motion.h2>
          </div>

          <ul className={styles.testimonialGrid} role="list">
            {testimonials.map((t, i) => (
              <motion.li
                key={t.name}
                className={styles.testimonialCard}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              >
                <div className={styles.quoteIcon} aria-hidden="true">&ldquo;</div>
                <blockquote className={styles.quote}>{t.quote}</blockquote>
                <footer className={styles.testimonialFooter}>
                  <div
                    className={styles.avatar}
                    style={{ background: t.accentColor }}
                    aria-hidden="true"
                  >
                    {t.initials}
                  </div>
                  <div>
                    <cite className={styles.authorName}>{t.name}</cite>
                    <span className={styles.authorRole}>{t.role}</span>
                    <span className={styles.authorCompany}>{t.company}</span>
                  </div>
                </footer>
              </motion.li>
            ))}
          </ul>

          {/* Client logos placeholder */}
          <motion.div
            className={styles.logosRow}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            role="list"
            aria-label="Algunos de nuestros clientes"
          >
            <p className={styles.logosLabel}>Trabajamos con empresas líderes</p>
            <div className={styles.logos}>
              {['Grupo Industrial', 'Parque FINSA', 'TechZone MTY', 'ManufacturaNorte', 'Stiva Park'].map((name) => (
                <div key={name} className={styles.logoChip} role="listitem">
                  {name}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
