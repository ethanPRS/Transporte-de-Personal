'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './QuoteModal.module.css';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  employees: string;
  route: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  employees: '',
  route: '',
  message: '',
};

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [status, setStatus] = useState<Status>('idle');
  const firstInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => firstInput.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm(INITIAL_FORM);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const resetAndClose = () => {
    setStatus('idle');
    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            aria-hidden="true"
          />
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <button
              className={styles.closeBtn}
              onClick={resetAndClose}
              aria-label="Cerrar formulario"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            {status === 'success' ? (
              <div className={styles.successState}>
                <div className={styles.successIcon} aria-hidden="true">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="15" stroke="var(--color-primary)" strokeWidth="2" fill="rgba(31,47,230,0.08)"/>
                    <path d="M10 16l4 4 8-8" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2>¡Cotización recibida!</h2>
                <p>Gracias <strong>{form.name || 'por contactarnos'}</strong>. Un ejecutivo de SALVI se pondrá en contacto contigo en las próximas 24 horas.</p>
                <button className="btn btn-primary" onClick={resetAndClose}>Cerrar</button>
              </div>
            ) : (
              <>
                <header className={styles.modalHeader}>
                  <h2 id="modal-title" className={styles.modalTitle}>Solicitar cotización</h2>
                  <p className={styles.modalSubtitle}>
                    Cuéntanos sobre tu empresa y te enviaremos una propuesta personalizada.
                  </p>
                </header>

                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  <div className={styles.formGrid}>
                    <div className={styles.field}>
                      <label htmlFor="name" className={styles.label}>Nombre completo *</label>
                      <input
                        ref={firstInput}
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="Tu nombre"
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="company" className={styles.label}>Empresa *</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="Nombre de tu empresa"
                        required
                        autoComplete="organization"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="email" className={styles.label}>Correo electrónico *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="correo@empresa.com"
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="phone" className={styles.label}>Teléfono / WhatsApp *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="+52 81 0000 0000"
                        required
                        autoComplete="tel"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="employees" className={styles.label}>No. de empleados aproximado</label>
                      <select
                        id="employees"
                        name="employees"
                        value={form.employees}
                        onChange={handleChange}
                        className={styles.select}
                      >
                        <option value="">Seleccionar</option>
                        <option value="1-25">1 – 25 personas</option>
                        <option value="26-100">26 – 100 personas</option>
                        <option value="101-300">101 – 300 personas</option>
                        <option value="300+">Más de 300 personas</option>
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="route" className={styles.label}>Ruta / Zona de interés</label>
                      <input
                        type="text"
                        id="route"
                        name="route"
                        value={form.route}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="Ej. San Pedro - Parque FINSA"
                      />
                    </div>
                  </div>

                  <div className={`${styles.field} ${styles.fullWidth}`}>
                    <label htmlFor="message" className={styles.label}>Mensaje adicional</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      className={styles.textarea}
                      placeholder="Cuéntanos más sobre tus necesidades de transporte..."
                      rows={3}
                    />
                  </div>

                  {status === 'error' && (
                    <p className={styles.errorMsg} role="alert">
                      Ocurrió un error al enviar. Por favor intenta de nuevo o contáctanos por WhatsApp.
                    </p>
                  )}

                  <button
                    type="submit"
                    className={`btn btn-primary ${styles.submitBtn}`}
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? 'Enviando...' : 'Enviar solicitud'}
                    {status !== 'loading' && (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M14 2L2 8l4 2 2 4 6-12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
