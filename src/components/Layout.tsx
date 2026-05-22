import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, Facebook, Mail, MessageCircle, ArrowUp, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const Logo = () => (
  <Link to="/" className="flex items-center gap-3 group shrink-0">
    <div className="bg-navy-surface p-2 pr-4 border-l-4 border-corp-blue rounded-r-lg group-hover:border-sky-accent transition-colors duration-300">
      <div className="flex flex-col">
        <span className="font-sora font-bold text-xl tracking-wider leading-none text-white group-hover:text-sky-accent transition-colors duration-300">
          IBC
        </span>
        <span className="text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-sky-accent leading-tight">
          INTER EC
        </span>
      </div>
    </div>
  </Link>
);

const NavLinks = [
  { name: 'Inicio', path: '/' },
  { name: 'Servicios', path: '/servicios' },
  { name: 'Capacitaciones', path: '/capacitaciones' },
  { name: 'Casos de Éxito', path: '/casos' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contacto', path: '/contacto' },
];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setShowScrollTop(y > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const isNavDark = scrolled || mobileMenuOpen || !isHome;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white-smoke text-navy-deep">
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <nav
        className={cn(
          'fixed top-0 w-full z-50 transition-all duration-300 h-20 flex items-center border-b',
          isNavDark
            ? 'bg-navy-deep/92 backdrop-blur-xl border-navy-border shadow-lg shadow-black/25'
            : 'bg-transparent border-transparent'
        )}
      >
        <div className="w-full flex justify-between items-center px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
          <Logo />

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {NavLinks.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path !== '/' && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    'font-sans text-[14px] font-medium transition-colors relative group py-1',
                    isActive ? 'text-sky-accent' : 'text-slate-300 hover:text-white'
                  )}
                >
                  {link.name}
                  <span
                    className={cn(
                      'absolute -bottom-0.5 left-0 h-[2px] bg-sky-accent rounded-full transition-all duration-300',
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    )}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-1.5 bg-corp-blue text-white px-5 py-2.5 rounded-full text-sm font-semibold cta-shadow hover:bg-corp-blue-hover hover:-translate-y-0.5 transition-all duration-200"
            >
              Agenda una Consulta
              <ChevronRight size={14} />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-sky-accent p-2 rounded-lg hover:bg-white/5 transition-colors focus:outline-none"
            aria-label="Abrir menú"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileMenuOpen ? 'x' : 'menu'}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.15 }}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 bottom-0 z-40 w-[78%] max-w-xs bg-navy-deep border-l border-navy-border flex flex-col shadow-2xl lg:hidden"
            >
              {/* Drawer header */}
              <div className="h-20 flex items-center px-6 border-b border-navy-border">
                <Logo />
              </div>

              {/* Links */}
              <nav className="flex-1 px-4 py-6 flex flex-col gap-1 overflow-y-auto">
                {NavLinks.map((link, i) => {
                  const isActive =
                    location.pathname === link.path ||
                    (link.path !== '/' && location.pathname.startsWith(link.path));
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.25 }}
                    >
                      <Link
                        to={link.path}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3.5 rounded-xl font-sora text-lg font-semibold transition-all',
                          isActive
                            ? 'text-white bg-navy-surface border-l-4 border-sky-accent pl-3'
                            : 'text-slate-400 hover:text-white hover:bg-navy-surface/60'
                        )}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Drawer CTA */}
              <motion.div
                className="p-6 border-t border-navy-border"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38 }}
              >
                <Link
                  to="/contacto"
                  className="block text-center bg-corp-blue text-white font-sora font-bold text-base rounded-full py-4 cta-shadow hover:bg-corp-blue-hover transition-all active:scale-95"
                >
                  Agenda una Consulta
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Scroll-to-top ──────────────────────────────────────── */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-corp-blue text-white rounded-full shadow-lg hover:bg-corp-blue-hover hover:-translate-y-1 active:scale-90 transition-all duration-200 flex items-center justify-center cta-shadow"
            aria-label="Volver arriba"
          >
            <ArrowUp size={20} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Page content ───────────────────────────────────────── */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-navy-deep border-t border-navy-border pt-16 pb-0 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
            {/* Brand */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <Logo />
              <p className="text-slate-400 mt-3 max-w-sm text-sm leading-relaxed">
                Estrategia. Capacitación. Crecimiento.<br />
                Consultoría empresarial y capacitación corporativa para PYMES y
                emprendedores en Ecuador.
              </p>
              <div className="flex gap-3 mt-2">
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-corp-blue/90 flex items-center justify-center text-white hover:bg-corp-blue hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full border border-navy-border flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="mailto:contacto@ibcinter.ec"
                  aria-label="Email"
                  className="w-9 h-9 rounded-full border border-navy-border flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Mail size={16} />
                </a>
                <a
                  href="#"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full border border-navy-border flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <MessageCircle size={16} />
                </a>
              </div>
            </div>

            {/* Empresa */}
            <div className="md:col-span-2 md:col-start-6">
              <h4 className="font-sora text-white font-semibold mb-5 text-xs uppercase tracking-widest">
                Empresa
              </h4>
              <ul className="flex flex-col gap-3 text-slate-400 text-sm">
                {[
                  { label: 'Nosotros', to: '/nosotros' },
                  { label: 'Servicios', to: '/servicios' },
                  { label: 'Casos de Éxito', to: '/casos' },
                ].map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="hover:text-sky-accent transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recursos */}
            <div className="md:col-span-2">
              <h4 className="font-sora text-white font-semibold mb-5 text-xs uppercase tracking-widest">
                Recursos
              </h4>
              <ul className="flex flex-col gap-3 text-slate-400 text-sm">
                {[
                  { label: 'Capacitaciones', to: '/capacitaciones' },
                  { label: 'Blog Empresarial', to: '/blog' },
                  { label: 'Contacto', to: '/contacto' },
                ].map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="hover:text-sky-accent transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacto rápido */}
            <div className="md:col-span-4">
              <h4 className="font-sora text-white font-semibold mb-5 text-xs uppercase tracking-widest">
                Contacto Directo
              </h4>
              <div className="flex flex-col gap-3 text-sm text-slate-400">
                <a
                  href="mailto:contacto@ibcinter.ec"
                  className="hover:text-sky-accent transition-colors flex items-center gap-2"
                >
                  <Mail size={14} />
                  contacto@ibcinter.ec
                </a>
                <a
                  href="#"
                  className="hover:text-sky-accent transition-colors flex items-center gap-2"
                >
                  <MessageCircle size={14} />
                  WhatsApp Directo
                </a>
                <p className="text-slate-500 text-xs mt-2">
                  Lunes a Viernes · 9:00 – 18:00 (ECT)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
            <p className="text-[11px] font-sans font-medium text-slate-500 uppercase tracking-widest hidden md:block italic">
              Estrategia · Capacitación · Crecimiento
            </p>
            <p className="text-[11px] font-sans text-slate-500 text-center">
              © 2025 IBC Inter EC · Consultoría Empresarial · Ecuador
            </p>
            <div className="flex gap-2 shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-corp-blue" />
              <div className="w-1.5 h-1.5 rounded-full bg-sky-accent" />
              <div className="w-1.5 h-1.5 rounded-full bg-success-green" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
