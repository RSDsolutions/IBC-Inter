import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MoveDown, TrendingUp, FileText, Target, Megaphone, BarChart2,
  Users, ArrowUpRight, CheckCircle2, ChevronRight, Linkedin, X, Star,
} from 'lucide-react';
import { GeometricGrid, DotMatrix, ChartPlaceholder } from '../components/ui/SVGs';
import { Button, Badge } from '../components/ui/Globals';
import { motion, useInView, AnimatePresence } from 'motion/react';

// ── Animated count-up hook ────────────────────────────────────────────────────
const useCountUp = (target: number, duration = 1600) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  return { count, ref };
};

// ── Stat card ─────────────────────────────────────────────────────────────────
const StatCard = ({
  prefix = '',
  suffix = '',
  value,
  label,
  color = 'text-sky-accent',
}: {
  prefix?: string;
  suffix?: string;
  value: number;
  label: string;
  color?: string;
}) => {
  const { count, ref } = useCountUp(value);
  return (
    <div
      ref={ref}
      className="flex flex-col flex-1 px-8 py-6 md:py-0 border-b md:border-b-0 md:border-r border-navy-border last:border-0 justify-center"
    >
      <h3 className={`text-4xl font-sora font-bold ${color}`}>
        {prefix}{count}{suffix}
      </h3>
      <p className="text-[11px] uppercase tracking-widest text-slate-400 font-medium font-sans mt-1">
        {label}
      </p>
    </div>
  );
};

// ── Section heading ───────────────────────────────────────────────────────────
const SectionHeading = ({
  children,
  subtitle,
  light = false,
  tag,
}: {
  children: React.ReactNode;
  subtitle?: string;
  light?: boolean;
  tag?: string;
}) => (
  <div className="flex flex-col items-center text-center mb-16">
    {tag && (
      <span className={`inline-block text-[11px] font-semibold uppercase tracking-widest mb-3 px-4 py-1.5 rounded-full ${light ? 'bg-white/10 text-sky-accent' : 'bg-corp-blue/10 text-corp-blue'}`}>
        {tag}
      </span>
    )}
    <h2
      className={`text-[34px] md:text-[44px] font-sora font-semibold tracking-tight ${light ? 'text-white' : 'text-navy-deep'}`}
    >
      {children}
    </h2>
    <div className="w-16 h-1 bg-corp-blue rounded-full mt-4" />
    {subtitle && (
      <p className={`max-w-2xl font-sans mt-5 leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

// ── Testimonials data ─────────────────────────────────────────────────────────
const testimonials = [
  {
    quote:
      'IBC nos ayudó a estructurar nuestra área comercial desde cero. En 4 meses duplicamos la cartera de clientes y por fin teníamos un proceso de ventas replicable.',
    name: 'Carlos Dávila',
    role: 'Gerente General',
    company: 'RetailCorp Ecuador',
    city: 'Guayaquil',
  },
  {
    quote:
      'El plan de negocio que desarrollaron fue clave para obtener el crédito bancario que necesitábamos. Profesionales, rigurosos y con un dominio real del mercado ecuatoriano.',
    name: 'María Andrade',
    role: 'Fundadora & CEO',
    company: 'Constructora Andrade',
    city: 'Quito',
  },
  {
    quote:
      'La capacitación en ventas fue una inversión que se pagó sola en el primer mes. Mi equipo cerró un 38% más de contratos tras la formación con IBC.',
    name: 'Sebastián Romero',
    role: 'Director Comercial',
    company: 'TechSoluciones S.A.',
    city: 'Cuenca',
  },
];

// ── Service cards data ────────────────────────────────────────────────────────
const services = [
  {
    icon: TrendingUp,
    title: 'Consultoría para PYMES',
    desc: 'Diagnóstico, estrategia y acompañamiento personalizado para impulsar el crecimiento de tu empresa.',
    color: 'text-corp-blue',
    bg: 'bg-blue-50',
  },
  {
    icon: FileText,
    title: 'Planes de Negocio',
    desc: 'Estructuramos tu idea en un plan viable, financieramente sólido y listo para presentar a inversores o bancos.',
    color: 'text-sky-accent',
    bg: 'bg-sky-50',
  },
  {
    icon: Target,
    title: 'Capacitación en Ventas',
    desc: 'Entrenamos a tu equipo comercial con metodologías modernas y casos reales del mercado ecuatoriano.',
    color: 'text-success-green',
    bg: 'bg-emerald-50',
  },
  {
    icon: Megaphone,
    title: 'Marketing & Publicidad',
    desc: 'Estrategias de posicionamiento, branding y campañas digitales orientadas a resultados medibles.',
    color: 'text-amber-alert',
    bg: 'bg-amber-50',
  },
  {
    icon: BarChart2,
    title: 'Proyectos de Inversión',
    desc: 'Desarrollamos y evaluamos proyectos de inversión con análisis de viabilidad, TIR y retorno esperado.',
    color: 'text-corp-blue',
    bg: 'bg-blue-50',
  },
  {
    icon: Users,
    title: 'Seminarios & Talleres',
    desc: 'Programas de formación grupales, presenciales y virtuales para equipos corporativos y gremios.',
    color: 'text-sky-accent',
    bg: 'bg-sky-50',
  },
];

// ── Main component ────────────────────────────────────────────────────────────
export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center bg-hero-gradient pt-20 overflow-hidden">
        <GeometricGrid className="opacity-10" />

        {/* Ambient glow */}
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-corp-blue/20 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20">
          {/* Left copy */}
          <motion.div
            className="lg:col-span-7 flex flex-col gap-6"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <div className="inline-flex self-start items-center gap-2 bg-navy-surface border border-navy-border px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-success-green animate-pulse shrink-0" />
              <span className="text-[11px] uppercase font-semibold tracking-widest text-sky-accent">
                Consultoría de Élite en Ecuador
              </span>
            </div>

            <h1 className="text-[52px] sm:text-[64px] font-sora font-bold text-white leading-[1.05] tracking-tight">
              Llevamos tu empresa al{' '}
              <span className="text-sky-accent">siguiente nivel.</span>
            </h1>

            <p className="text-lg text-slate-300 max-w-lg font-sans leading-relaxed">
              Consultoría estratégica, capacitación en ventas y desarrollo de
              negocios para emprendedores y PYMES que buscan resultados medibles.
            </p>

            <div className="flex flex-wrap gap-4 mt-1">
              <Link to="/servicios">
                <Button>Conocer Servicios</Button>
              </Link>
              <Link to="/contacto">
                <Button variant="outline">Hablar con un Consultor</Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-4 text-slate-400 text-sm font-sans">
              {['+300 empresas', '10+ años', 'Quito · Guayaquil · Cuenca'].map(
                (t, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-success-green shrink-0" />
                    {t}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right card */}
          <motion.div
            className="lg:col-span-5 relative h-[420px]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="absolute inset-0 bg-navy-surface border border-navy-border p-8 rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-end">
              <ChartPlaceholder className="absolute inset-0 z-0 opacity-40" />
              <div className="absolute top-0 right-0 p-4 opacity-10 z-0">
                <TrendingUp size={140} strokeWidth={1} className="text-sky-accent" />
              </div>

              <div className="relative z-10 flex flex-col space-y-3">
                {[
                  {
                    icon: <ArrowUpRight size={15} />,
                    label: '+300 empresas asesoradas',
                    value: '↑ 92%',
                    iconBg: 'bg-sky-accent/10 text-sky-accent',
                    valueCls: 'text-success-green',
                  },
                  {
                    icon: <CheckCircle2 size={15} />,
                    label: '10+ años de trayectoria',
                    value: 'Ecuador',
                    iconBg: 'bg-success-green/10 text-success-green',
                    valueCls: 'text-sky-accent',
                  },
                  {
                    icon: <Star size={15} />,
                    label: 'Satisfacción del cliente',
                    value: '4.9 / 5',
                    iconBg: 'bg-amber-alert/10 text-amber-alert',
                    valueCls: 'text-amber-alert',
                  },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 bg-navy-deep/80 backdrop-blur-sm border border-navy-border rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${row.iconBg}`}>
                        {row.icon}
                      </div>
                      <span className="text-xs font-medium text-slate-300">{row.label}</span>
                    </div>
                    <span className={`text-xs font-bold ${row.valueCls}`}>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-gradient-to-br from-amber-alert to-amber-600 p-4 rounded-2xl shadow-2xl border border-white/10 z-20"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-1">
                Próximo Seminario
              </p>
              <p className="text-sm font-sora font-bold text-white">
                Ventas de Alto Impacto 2025
              </p>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-[10px] bg-black/25 px-2 py-0.5 rounded-md text-white font-medium">
                  8 cupos
                </span>
                <Link to="/contacto">
                  <ChevronRight size={12} strokeWidth={3} className="text-white" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-[10px] text-sky-accent uppercase tracking-widest">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <MoveDown size={18} className="text-sky-accent" />
          </motion.div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────── */}
      <section className="bg-navy-surface border-y border-navy-border h-auto md:h-32 flex items-center z-10 relative">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row h-full w-full">
            <StatCard prefix="+" value={300} label="Empresas Asesoradas" />
            <StatCard suffix="+" value={10} label="Años de Experiencia" />
            <StatCard value={7} label="Líneas de Servicio" color="text-success-green" />
            <StatCard suffix="%" value={92} label="Satisfacción Cliente" color="text-success-green" />
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="py-28 bg-white-smoke">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Lo que ofrecemos"
            subtitle="Soluciones estratégicas diseñadas para cada etapa del crecimiento de tu empresa."
          >
            Nuestros Servicios
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                className="group relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-[0_8px_30px_rgba(29,78,216,0.12)] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden border border-slate-100"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-corp-blue scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left rounded-full" />

                <div className={`w-12 h-12 ${service.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon size={24} className={service.color} />
                </div>
                <h3 className="text-lg font-sora font-semibold text-navy-deep mb-2.5">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed font-sans text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 text-corp-blue font-semibold hover:text-corp-blue-hover transition group"
            >
              Ver todos los servicios
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Problem / Solution ───────────────────────────────── */}
      <section className="py-28 bg-navy-deep relative overflow-hidden">
        <GeometricGrid className="opacity-15" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Problems */}
            <motion.div
              className="flex flex-col"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl lg:text-[40px] font-sora font-semibold text-white leading-tight mb-8">
                ¿Tu empresa enfrenta estos desafíos?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Ventas estancadas',
                  'Sin estrategia clara',
                  'Equipo sin capacitación',
                  'Plan de negocio desactualizado',
                ].map((prob, i) => (
                  <motion.div
                    key={i}
                    className="bg-navy-surface border border-navy-border p-5 rounded-xl flex items-start gap-4"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-amber-alert/10 flex items-center justify-center text-amber-alert shrink-0">
                      <X size={16} />
                    </div>
                    <span className="text-slate-300 font-sans text-sm">{prob}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Solutions */}
            <motion.div
              className="flex flex-col"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl lg:text-[40px] font-sora font-semibold text-sky-accent leading-tight mb-8">
                IBC tiene la solución.
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  'Estrategia de crecimiento',
                  'Consultoría personalizada',
                  'Programas de entrenamiento',
                  'Planes estructurados',
                ].map((sol, i) => (
                  <motion.div
                    key={i}
                    className="bg-navy-surface border border-sky-accent/25 p-5 rounded-xl flex items-start gap-4"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.1 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-sky-accent/10 flex items-center justify-center text-sky-accent shrink-0">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-white font-sans text-sm">{sol}</span>
                  </motion.div>
                ))}
              </div>
              <div className="bg-gradient-to-r from-amber-alert/20 to-transparent p-6 rounded-xl border-l-4 border-amber-alert">
                <p className="text-white font-sora font-semibold mb-4">
                  ¿Te identificas con alguno de estos?
                </p>
                <Link to="/contacto">
                  <Button variant="amber">
                    Agenda tu diagnóstico gratuito
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Featured Event ───────────────────────────────────── */}
      <section className="py-28 bg-cta-gradient relative overflow-hidden">
        <DotMatrix className="opacity-15 text-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-navy-deep rounded-2xl p-8 lg:p-12 border-2 border-amber-alert shadow-2xl relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-72 h-72 bg-corp-blue blur-[120px] opacity-25 rounded-full pointer-events-none" />

            <Badge variant="amber">PRÓXIMO SEMINARIO</Badge>
            <h2 className="text-3xl lg:text-[44px] font-sora font-bold text-white mt-4 mb-2">
              Estrategias de Ventas para PYMES 2025
            </h2>
            <p className="text-sky-accent font-sans mb-8">
              Quito, Ecuador · 24 de Julio · Presencial & Virtual
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-0">
              <ul className="space-y-3">
                {[
                  'Prospección moderna B2B',
                  'Manejo de objeciones en crisis',
                  'Cierres de alto impacto',
                  'Seguimiento y fidelización',
                ].map((t, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 font-sans">
                    <CheckCircle2 size={17} className="text-success-green shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-center bg-navy-surface rounded-xl p-6 border border-navy-border">
                <p className="text-amber-alert font-sora font-semibold text-lg mb-1">
                  Quedan 5 cupos disponibles
                </p>
                <p className="text-slate-400 text-sm mb-5">No pierdas tu lugar</p>
                <Link to="/contacto">
                  <Button variant="white" className="w-full">Reservar mi cupo</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <section className="py-28 bg-light-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Casos de éxito"
            subtitle="Más de 300 empresas han transformado sus resultados con nuestra guía."
          >
            Lo que dicen nuestros clientes
          </SectionHeading>

          {/* Desktop: 3 columns */}
          <div className="hidden md:grid grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 border-l-4 border-l-corp-blue hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-corp-blue text-corp-blue" />
                  ))}
                </div>
                <p className="font-sans italic text-slate-600 mb-6 leading-relaxed text-[15px]">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-sora font-semibold text-navy-deep">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}, {t.company}</p>
                  <p className="text-xs text-sky-accent font-semibold uppercase mt-1 tracking-wide">{t.city}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile: carousel */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 border-l-4 border-l-corp-blue"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-corp-blue text-corp-blue" />
                  ))}
                </div>
                <p className="font-sans italic text-slate-600 mb-6 leading-relaxed">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div>
                  <p className="font-sora font-semibold text-navy-deep">
                    {testimonials[activeTestimonial].name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {testimonials[activeTestimonial].role}, {testimonials[activeTestimonial].company}
                  </p>
                  <p className="text-xs text-sky-accent font-semibold uppercase mt-1">
                    {testimonials[activeTestimonial].city}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeTestimonial ? 'w-6 bg-corp-blue' : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <section className="py-28 bg-hero-gradient relative overflow-hidden text-center">
        <GeometricGrid className="opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-corp-blue/5 to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <Badge variant="sky">Consulta inicial gratuita</Badge>
            <h2 className="text-[44px] font-sora font-bold text-white mb-4 mt-4">
              ¿Listo para transformar tu negocio?
            </h2>
            <p className="text-xl text-slate-300 font-sans mb-10 leading-relaxed">
              Una consulta inicial sin costo. Sin compromisos. Solo resultados.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contacto">
                <Button variant="white" className="text-base px-8 py-4">
                  Hablar con IBC Ahora
                </Button>
              </Link>
              <a
                href="#"
                className="flex items-center gap-2 text-sky-accent hover:text-white transition font-sans font-medium"
              >
                <Linkedin size={22} />
                Conectar en LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
