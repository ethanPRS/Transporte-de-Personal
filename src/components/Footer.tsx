'use client';

import styles from './Footer.module.css';

const WHATSAPP_NUMBER = '528100000000';
const WHATSAPP_MSG = encodeURIComponent('Hola SALVI, me interesa cotizar transporte de personal.');

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#contacto', label: 'Cotización' },
];

const legalLinks = [
  { href: '/privacidad', label: 'Aviso de Privacidad' },
  { href: '/terminos', label: 'Términos de Servicio' },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <a href="#inicio" className={styles.logo} onClick={(e) => { e.preventDefault(); scrollTo('#inicio'); }} aria-label="SALVI">
              <span className={styles.logoText}>SALVI</span>
              <span className={styles.logoDot}>•</span>
            </a>
            <p className={styles.tagline}>Contigo a todas partes</p>
            <p className={styles.desc}>
              Transporte de personal corporativo seguro, puntual y confiable para empresas
              en Monterrey y zona norte de México.
            </p>
            {/* Social icons */}
            <div className={styles.social} role="list" aria-label="Redes sociales">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="WhatsApp"
                role="listitem"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com/salvitransporte"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="Facebook"
                role="listitem"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/salvi-transporte"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="LinkedIn"
                role="listitem"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Nav links */}
          <nav className={styles.navCol} aria-label="Navegación del pie de página">
            <h3 className={styles.colTitle}>Navegación</h3>
            <ul role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={styles.footerLink}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav className={styles.navCol} aria-label="Servicios">
            <h3 className={styles.colTitle}>Servicios</h3>
            <ul role="list">
              {['Transporte Corporativo', 'Shuttle de Empleados', 'Parques Industriales', 'Transporte Especial'].map((s) => (
                <li key={s}>
                  <a
                    href="#servicios"
                    className={styles.footerLink}
                    onClick={(e) => { e.preventDefault(); scrollTo('#servicios'); }}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className={styles.navCol}>
            <h3 className={styles.colTitle}>Contacto</h3>
            <address className={styles.contactList}>
              <p>
                <strong>Monterrey, Nuevo León</strong><br />
                México
              </p>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className={styles.footerLink}>
                WhatsApp: +52 81 0000 0000
              </a>
              <a href="mailto:contacto@salvi.com.mx" className={styles.footerLink}>
                contacto@salvi.com.mx
              </a>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} SALVI Transporte de Personal. Todos los derechos reservados.
          </p>
          <nav aria-label="Legal">
            <ul className={styles.legalLinks} role="list">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={styles.legalLink}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
