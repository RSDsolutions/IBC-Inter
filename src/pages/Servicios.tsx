import React from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, FileText, Target, Megaphone, BarChart2, Users,
  ChevronDown, Rocket, CheckCircle2, ArrowRight,
} from 'lucide-react';
import { Button, Badge } from '../components/ui/Globals';
import { ChartPlaceholder } from '../components/ui/SVGs';
import { motion } from 'motion/react';

const ServiceDetails = [
  {
    icon: TrendingUp,
    title: 'Consultoría para PYMES',
    badge: 'Más solicitado',
    badgeVariant: 'sky' as const,
    desc: 'Analizamos la situación actual de tu empresa, identificamos oportunidades de mejora y diseñamos una hoja de ruta estratégica personalizada. Acompañamiento continuo durante la implementación.',
    deliverables: [
      'Diagnóstico Operativo 360°',
      'Estrategia de Crecimiento',
      'Optimización de Procesos',
      'Acompañamiento Mensual',
    ],
    stat: '80%',
    statText: 'de nuestras PYMES asesoradas mejoran sus márgenes en el primer trimestre.',
  },
  {
    icon: FileText,
    title: 'Planes de Negocio',
    desc: 'Desarrollamos planes de negocio completos: análisis de mercado, estructura financiera, proyecciones, modelo de ingresos y estrategia de lanzamiento. Listos para presentar a bancos o inversionistas.',
    deliverables: [
      'Análisis FODA profundo',
      'Proyecciones financieras a 3 años',
      'Modelo Canvas',
      'Estudio de mercado',
      'Pitch deck ejecutivo',
    ],
    flip: true,
  },
  {
    icon: Target,
    title: 'Capacitación en Ventas',
    desc: 'Formamos y entrenamos a tu equipo comercial con metodologías probadas: venta consultiva, manejo de objeciones, cierre efectivo y gestión de cartera. Modalidad presencial o virtual.',
    pills: ['Programas de 8 a 40 horas', 'Presencial', 'Virtual', 'In-company'],
    stat: '38%',
    statText: 'de aumento promedio en cierres tras nuestros programas de capacitación.',
  },
  {
    icon: Megaphone,
    title: 'Marketing & Publicidad',
    desc: 'Diseñamos estrategias de marketing digital y tradicional: posicionamiento de marca, gestión de redes sociales, campañas en Meta y Google, email marketing y branding corporativo.',
    pills: ['Branding', 'Redes Sociales', 'SEO', 'Campañas Pagadas', 'Identidad Visual'],
    flip: true,
  },
  {
    icon: BarChart2,
    title: 'Proyectos de Inversión',
    desc: 'Evaluamos la viabilidad técnica, financiera y de mercado de proyectos de inversión. Estructuramos el proyecto para presentación ante instituciones financieras o socios inversionistas.',
    pills: ['Factibilidad técnica', 'Análisis TIR / VAN', 'Pitch Inversor', 'Due Diligence'],
  },
  {
    icon: Rocket,
    title: 'Motivación y Entrenamiento',
    desc: 'Programas de coaching y motivación para líderes empresariales y equipos de trabajo. Desarrollamos habilidades blandas, liderazgo efectivo y mentalidad de crecimiento.',
    pills: ['Charla motivacional', 'Taller grupal', 'Coaching 1 a 1'],
    flip: true,
  },
  {
    icon: Users,
    title: 'Seminarios & Talleres Corporativos',
    desc: 'Organizamos y facilitamos seminarios temáticos, talleres prácticos y jornadas de capacitación para empresas, gremios y asociaciones empresariales de Ecuador.',
    pills: ['Programas a Medida', 'Certificación', 'Presencial & Virtual'],
  },
];

const faqItems = [
  {
    q: '¿Atienden empresas fuera de Quito?',
    a: 'Sí. Atendemos empresas en todo Ecuador — Guayaquil, Cuenca, Ambato, Loja y más ciudades. También ofrecemos modalidad 100% virtual para quienes prefieren flexibilidad geográfica.',
  },
  {
    q: '¿Ofrecen consultoría virtual?',
    a: 'Absolutamente. Toda nuestra oferta de consultoría y capacitación puede realizarse de forma virtual mediante plataformas como Zoom o Teams. El nivel de acompañamiento es igual al presencial.',
  },
  {
    q: '¿Cuánto dura un proceso de consultoría?',
    a: 'Depende del alcance. Un diagnóstico inicial puede completarse en 2 semanas; un proceso de consultoría estratégica completo abarca de 3 a 6 meses con sesiones periódicas y entregables concretos.',
  },
  {
    q: '¿Los seminarios se pueden personalizar para mi empresa?',
    a: 'Sí. Diseñamos seminarios y talleres completamente a medida según el sector, tamaño de tu empresa y los objetivos específicos del equipo. Contáctanos para recibir una propuesta personalizada.',
  },
  {
    q: '¿Tienen certificaciones para los participantes?',
    a: 'Sí. Al finalizar nuestros programas de capacitación, los participantes reciben un certificado de IBC Inter EC que acredita las horas y las competencias desarrolladas.',
  },
  {
    q: '¿Cuál es el costo de una consulta inicial?',
    a: 'La primera consulta de 30 minutos es completamente gratuita y sin compromiso. Su objetivo es entender tu situación y definir si y cómo podemos agregar valor a tu empresa.',
  },
];

export default function Servicios() {
  return (
    <div className="flex flex-col pt-20">
      {/* Header */}
      <section className="bg-navy-deep py-24 border-b border-navy-border relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-corp-blue/10 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Badge variant="sky" className="mb-4">Nuestros Servicios</Badge>
          <h1 className="text-4xl md:text-5xl font-sora font-bold text-white mb-4 mt-3">
            Soluciones para cada etapa
          </h1>
          <p className="text-xl text-slate-300 font-sans max-w-2xl mx-auto leading-relaxed">
            Desde el diagnóstico inicial hasta la implementación — acompañamos el crecimiento de tu negocio.
          </p>
        </div>
      </section>

      {/* Services */}
      {ServiceDetails.map((service, idx) => (
        <section key={idx} className={`py-24 ${idx % 2 === 0 ? 'bg-white' : 'bg-light-surface'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
            >
              {/* Text */}
              <div className={`flex flex-col ${service.flip ? 'lg:order-2' : 'lg:order-1'}`}>
                {service.badge && (
                  <div className="self-start mb-4">
                    <Badge variant={service.badgeVariant || 'sky'}>
                      {service.badge}
                    </Badge>
                  </div>
                )}
                <div className="w-14 h-14 bg-navy-surface rounded-xl flex items-center justify-center mb-5">
                  <service.icon size={28} className="text-sky-accent" />
                </div>
                <h2 className="text-3xl font-sora font-bold text-navy-deep mb-4">{service.title}</h2>
                <p className="text-slate-600 font-sans leading-relaxed text-lg mb-7">{service.desc}</p>

                {service.deliverables && (
                  <ul className="space-y-2.5 mb-7">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 font-sans text-slate-700">
                        <CheckCircle2 size={17} className="text-success-green shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {service.pills && (
                  <div className="flex flex-wrap gap-2 mb-7">
                    {service.pills.map((pill, i) => (
                      <span
                        key={i}
                        className="bg-white border border-slate-200 text-slate-600 font-sans font-medium text-sm px-4 py-1.5 rounded-full shadow-sm"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                )}

                <Link to="/contacto" className="self-start">
                  <Button className="gap-2">
                    Solicitar información
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>

              {/* Visual */}
              <div className={`flex flex-col ${service.flip ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="bg-navy-surface rounded-2xl border border-navy-border p-8 shadow-xl relative overflow-hidden h-[380px] flex flex-col justify-end">
                  <ChartPlaceholder className="absolute inset-0 opacity-40" />
                  {service.stat && (
                    <div className="relative z-10 bg-navy-deep/90 backdrop-blur-md border border-navy-border p-6 rounded-xl">
                      <p className="text-5xl font-sora font-bold text-success-green mb-2">{service.stat}</p>
                      <p className="text-slate-300 font-sans text-sm leading-relaxed">{service.statText}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="py-24 bg-navy-deep">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-sora font-bold text-white">Preguntas Frecuentes</h2>
            <div className="w-12 h-0.5 bg-corp-blue rounded-full mx-auto mt-4" />
          </div>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <motion.details
                key={i}
                className="group bg-navy-surface rounded-xl border border-navy-border overflow-hidden"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <summary className="flex justify-between items-center font-sora font-semibold text-white p-6 cursor-pointer list-none select-none hover:text-sky-accent transition-colors">
                  {item.q}
                  <span className="transition-transform duration-300 group-open:rotate-180 text-sky-accent shrink-0 ml-4">
                    <ChevronDown size={20} />
                  </span>
                </summary>
                <div className="text-slate-400 font-sans p-6 pt-0 border-t border-navy-border/50 leading-relaxed">
                  {item.a}
                </div>
              </motion.details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-400 font-sans mb-6">¿Tienes otra pregunta?</p>
            <Link to="/contacto">
              <Button>Contáctanos directamente</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
