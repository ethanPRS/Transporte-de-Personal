'use client';

import { useState, useEffect } from 'react';
import styles from './CookieConsent.module.css';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cookie-consent');
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.banner} role="region" aria-label="Aviso de cookies">
      <div className={styles.inner}>
        <p className={styles.text}>
          Usamos cookies para mejorar tu experiencia en nuestro sitio.{' '}
          <a href="/privacidad" className={styles.link}>Aviso de privacidad</a>
        </p>
        <div className={styles.actions}>
          <button className={`btn btn-secondary ${styles.declineBtn}`} onClick={decline}>
            Rechazar
          </button>
          <button className={`btn btn-primary ${styles.acceptBtn}`} onClick={accept}>
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
