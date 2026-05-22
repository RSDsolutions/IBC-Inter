import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, CheckCircle2, Clock, Monitor, Users } from 'lucide-react';
import { Button, Badge } from '../components/ui/Globals';
import { motion, AnimatePresence } from 'motion/react';

const Programs = [
  {
    title: 'Ventas de Alto Rendimiento',
    category: 'Ventas',
    duration: '16 horas',
    modality: 'Presencial/Virtual',
    desc: 'Técnicas avanzadas de cierre, negociación B2B y manejo de objeciones en escenarios reales.',
    target: 'Equipos de ventas',
    highlights: ['Cierre en frío y en caliente', 'Role-play en vivo', 'Guía de objeciones'],
  },
  {
    title: 'Marketing Digital para PYMES',
    category: 'Marketing',
    duration: '8 horas',
    modality: 'Virtual',
    desc: 'Aprende a captar clientes con pauta digital, estrategia orgánica y posicionamiento de marca.',
    target: 'Dueños y marketers',
    highlights: ['Meta Ads práctico', 'Google Business', 'Contenido que convierte'],
  },
  {
    title: 'Liderazgo y Gestión de Equipos',
    category: 'Liderazgo',
    duration: '2 días',
    modality: 'Presencial',
    desc: 'Desarrollo de habilidades directivas, gestión del cambio y resolución de conflictos.',
    target: 'Cargos gerenciales',
    highlights: ['Liderazgo situacional', 'Feedback efectivo', 'OKRs y KPIs'],
  },
  {
    title: 'Emprendimiento Estratégico',
    category: 'Emprendimiento',
    duration: '40 horas',
    modality: 'Híbrido',
    desc: 'De la idea al modelo de negocio rentable y escalable con metodologías probadas.',
    target: 'Emprendedores',
    highlights: ['Lean Canvas', 'MVP y validación', 'Pitch para inversores'],
  },
  {
    title: 'Finanzas para No Financieros',
    category: 'Finanzas',
    duration: '8 horas',
    modality: 'Virtual',
    desc: 'Domina el flujo de caja, presupuestos, costos y toma decisiones financieras con confianza.',
    target: 'Dueños de PYMES',
    highlights: ['Flujo de caja real', 'Punto de equilibrio', 'Estado financiero básico'],
  },
  {
    title: 'Negociación y Cierre Efectivo',
    category: 'Ventas',
    duration: '1 día',
    modality: 'Presencial',
    desc: 'Tácticas de negociación de alto valor para proyectos grandes y cuentas corporativas.',
    target: 'Key Account Managers',
    highlights: ['BATNA y anclas', 'Negociación por valor', 'Contratos y condiciones'],
  },
];

const modalityIcon = (mod: string) => {
  if (mod.includes('Virtual')) return <Monitor size={13} />;
  if (mod.includes('Presencial')) return <MapPin size={13} />;
  return <Users size={13} />;
};

export default function Capacitaciones() {
  const [filter, setFilter] = useState('Todos');
  const filters = ['Todos', 'Ventas', 'Marketing', 'Liderazgo', 'Emprendimiento', 'Finanzas'];

  const filteredPrograms =
    filter === 'Todos' ? Programs : Programs.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col pt-20">
      {/* Header */}
      <section className="bg-hero-gradient py-24 border-b border-navy-border relative overflow-hidden">
        <div className="absolute left-1/2 top-0 w-[600px] h-[300px] -translate-x-1/2 bg-corp-blue/15 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Badge variant="sky" className="mb-4">Programas de Formación</Badge>
          <h1 className="text-4xl md:text-5xl font-sora font-bold text-white mb-4 mt-3">
            Capacitaciones Corporativas
          </h1>
          <p className="text-xl text-slate-300 font-sans max-w-2xl mx-auto leading-relaxed">
            Formación práctica y aplicada para equipos que quieren resultados desde el primer día.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-28 bg-white-smoke">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2.5 mb-14 justify-center">
            {filters.map((f) => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`px-5 py-2 rounded-full font-sans text-sm font-medium transition-all duration-200 ${
                  filter === f
                    ? 'bg-corp-blue text-white shadow-md shadow-corp-blue/30'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {f}
              </motion.button>
            ))}
          </div>

          {/* Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredPrograms.map((p, i) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -8 }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="bg-navy-surface rounded-2xl p-7 border border-navy-border flex flex-col gap-4 hover:border-sky-accent/60 hover:shadow-lg hover:shadow-sky-accent/5 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Badge variant="sky">{p.category}</Badge>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-sans shrink-0">
                      {modalityIcon(p.modality)}
                      {p.modality}
                    </div>
                  </div>

                  <h3 className="text-lg font-sora font-bold text-white group-hover:text-sky-accent transition-colors">
                    {p.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-slate-400 text-xs font-sans">
                    <Clock size={13} className="text-amber-alert shrink-0" />
                    <span>{p.duration}</span>
                  </div>

                  <p className="text-slate-400 font-sans text-sm leading-relaxed flex-grow">{p.desc}</p>

                  {/* Highlights */}
                  <ul className="space-y-1.5">
                    {p.highlights.map((h, j) => (
                      <li key={j} className="flex items-center gap-2 text-slate-300 text-xs font-sans">
                        <CheckCircle2 size={13} className="text-success-green shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="w-full pt-4 border-t border-navy-border/50 mt-1">
                    <p className="text-[11px] text-sky-accent/80 font-sans font-semibold mb-3 uppercase tracking-wider">
                      Para: {p.target}
                    </p>
                    <Link to="/contacto" className="w-full">
                      <Button className="w-full">Solicitar información</Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Event */}
      <section className="py-24 bg-light-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-white border-2 border-amber-alert rounded-2xl p-8 lg:p-12 shadow-xl flex flex-col md:flex-row gap-10 items-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex-1">
              <Badge variant="amber">PRÓXIMO EVENTO</Badge>
              <h2 className="text-3xl font-sora font-bold text-navy-deep mt-4 mb-4">
                Estrategias de Ventas para PYMES 2025
              </h2>
              <div className="flex flex-col gap-2 mb-6">
                <span className="flex items-center gap-2 text-slate-600 font-sans text-sm">
                  <Calendar size={16} className="text-corp-blue shrink-0" />
                  24 de Julio, 2025
                </span>
                <span className="flex items-center gap-2 text-slate-600 font-sans text-sm">
                  <MapPin size={16} className="text-corp-blue shrink-0" />
                  Edificio Corporativo Central, Quito (+ Transmisión virtual)
                </span>
              </div>
              <ul className="space-y-2 mb-0">
                {[
                  'Manejo de objeciones B2B',
                  'Cierres de alto impacto',
                  'Role-play en vivo',
                  'Acceso a materiales digitales',
                ].map((t, i) => (
                  <li key={i} className="flex items-center gap-2 text-navy-deep font-sans text-sm">
                    <CheckCircle2 size={16} className="text-success-green shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-56 bg-slate-50 p-6 rounded-xl text-center border border-slate-200 shrink-0">
              <p className="font-sora font-semibold text-lg mb-1 text-navy-deep">Últimos cupos</p>
              <p className="text-slate-500 text-sm mb-5">Solo quedan 5 lugares</p>
              <Link to="/contacto">
                <Button className="w-full">Reservar cupo</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24 bg-navy-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-sora font-bold">Nuestra Metodología</h2>
            <div className="w-12 h-0.5 bg-corp-blue rounded-full mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Users size={28} className="text-sky-accent" />,
                t: 'Aprendizaje Activo',
                d: 'Menos teoría, más práctica. Fomentamos la participación constante con dinámicas, debates y ejercicios aplicados.',
              },
              {
                icon: <MapPin size={28} className="text-amber-alert" />,
                t: 'Casos Reales Ecuador',
                d: 'Estudiamos la realidad del mercado ecuatoriano, no ejemplos de Silicon Valley. Cada caso es local y relevante.',
              },
              {
                icon: <CheckCircle2 size={28} className="text-success-green" />,
                t: 'Implementación Inmediata',
                d: 'Sales del taller con herramientas, plantillas y planes de acción listos para aplicar al día siguiente.',
              },
            ].map((m, i) => (
              <motion.div
                key={i}
                className="bg-navy-surface p-8 border border-navy-border rounded-2xl hover:border-navy-border/80 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mb-5">{m.icon}</div>
                <h3 className="font-sora font-semibold text-xl mb-3">{m.t}</h3>
                <p className="text-slate-400 font-sans leading-relaxed text-sm">{m.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
