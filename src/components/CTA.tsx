'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './CTA.module.css';

interface CTAProps {
  onQuoteClick: () => void;
}

const WHATSAPP_NUMBER = '528100000000';
const WHATSAPP_MSG = encodeURIComponent('Hola SALVI, me interesa cotizar transporte de personal para mi empresa.');

export default function CTA({ onQuoteClick }: CTAProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="contacto" className={styles.cta} aria-label="Llamado a la acción" ref={ref}>
      {/* Background decoration */}
      <div className={styles.bgDecor} aria-hidden="true">
        <svg viewBox="0 0 1440 500" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <path d="M-50 300Q400 100 900 250Q1300 380 1490 200" stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none" strokeDasharray="10 8"/>
          <path d="M100 400Q600 150 1100 320Q1350 430 1550 300" stroke="rgba(244,196,0,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="6 10"/>
          <circle cx="200" cy="100" r="100" fill="rgba(160,51,200,0.12)"/>
          <circle cx="1300" cy="400" r="150" fill="rgba(244,196,0,0.07)"/>
        </svg>
      </div>

      <div className="container">
        <div className={styles.inner}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            ¿Listo para empezar?
          </motion.span>

          <motion.h2
            className={styles.headline}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Optimiza el transporte de tu equipo
            <span className={styles.accent}> hoy mismo</span>
          </motion.h2>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Reduce el estrés de tus colaboradores, mejora la puntualidad y confía el
            traslado de tu equipo a profesionales. Sin complicaciones.
          </motion.p>

          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <button
              className={`btn ${styles.primaryBtn}`}
              onClick={onQuoteClick}
              aria-label="Solicitar cotización de transporte de personal"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 12h6M9 16h6M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Solicitar cotización
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${styles.waBtn}`}
              aria-label="Contactar por WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              Hablar por WhatsApp
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className={styles.trustRow}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {['Sin costos ocultos', 'Respuesta en 24 hrs', 'Contrato flexible'].map((item) => (
              <span key={item} className={styles.trustItem}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="6" fill="rgba(244,196,0,0.25)"/>
                  <path d="M4.5 7l2 2 3-3" stroke="#F4C400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
