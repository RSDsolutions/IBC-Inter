import React from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button } from '../components/ui/Globals';

const Cases = [
  { industry: "Retail", name: "Supermercados Nacionales", city: "Guayaquil", challenge: "Ausencia de métricas de ventas y KPIs por sucursal.", solution: "Implementación de tableros de control y capacitación a gerentes.", result: "↑ 40% en ventas en 6 meses" },
  { industry: "Servicios", name: "Logística Express", city: "Quito", challenge: "Fuga de clientes B2B.", solution: "Rediseño de la experiencia del cliente y scripts de cierre.", result: "Retención de clientes al 95%" },
  { industry: "Salud", name: "Clínica Vida", city: "Cuenca", challenge: "Falta de plan estructurado para expansión.", solution: "Plan de negocio con proyecciones a 5 años.", result: "Plan de negocio aprobado por banco" },
  { industry: "Construcción", name: "Constructora Andes", city: "Quito", challenge: "Personal técnico sin habilidades comerciales.", solution: "Taller corporativo In-company de 40 horas.", result: "Equipo de 12 técnicos capacitados" },
  { industry: "Tecnología", name: "SaaS Ec", city: "Quito", challenge: "Alta tasa de churn de usuarios.", solution: "Diagnóstico operativo profundo y consultoría de UX.", result: "↓ 20% en churn anual" },
  { industry: "Alimentación", name: "Distribuidora del Austro", city: "Cuenca", challenge: "Inventarios inconsistentes y márgenes bajos.", solution: "Evaluación de costos y optimización de cadena de suministro.", result: "Mejora del 15% en márgenes" }
];

export default function Casos() {
  return (
    <div className="flex flex-col pt-20">
      <section className="bg-navy-deep py-20 border-b border-navy-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-sora font-bold text-white mb-4">Casos de Éxito</h1>
          <p className="text-xl text-sky-accent font-sans max-w-2xl mx-auto">Resultados reales de empresas reales.</p>
        </div>
      </section>

      <section className="bg-navy-surface py-12 border-b border-navy-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-center text-center gap-8">
            {[ 
              { n: "+300", t: "Empresas" },
              { n: "+1,200", t: "Profesionales capacitados" },
              { n: "10+", t: "Provincias atendidas" },
              { n: "92%", t: "Satisfacción promedio" }
            ].map((s,i) => (
              <div key={i} className="flex flex-col px-4 flex-1">
                <span className="text-4xl font-sora font-bold text-sky-accent mb-2">{s.n}</span>
                <span className="text-slate-400 font-sans tracking-wide">{s.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white-smoke">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Cases.map((c, i) => (
              <div key={i} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-sky-accent transition-all hover:shadow-[0_4px_20px_rgba(29,78,216,0.1)] hover:-translate-y-1">
                <div className="p-8 pb-6">
                  <Badge variant="sky">{c.industry}</Badge>
                  <h3 className="font-sora font-bold text-navy-deep text-xl mt-4 mb-1">{c.name}</h3>
                  <p className="text-sm text-slate-500 font-mono mb-6 uppercase tracking-wider">{c.city}</p>
                  
                  <div className="space-y-4 font-sans text-sm">
                    <div>
                      <span className="text-amber-alert font-bold block mb-1">Desafío:</span>
                      <p className="text-slate-600">{c.challenge}</p>
                    </div>
                    <div>
                      <span className="text-sky-500 font-bold block mb-1">Solución:</span>
                      <p className="text-slate-600">{c.solution}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-success-green/10 border-t border-success-green/20 p-6">
                  <p className="text-success-green font-sora font-bold text-lg text-center">{c.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-cta-gradient relative overflow-hidden text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-sora font-bold text-white mb-8">¿Quieres ser nuestro próximo caso de éxito?</h2>
          <Link to="/contacto">
            <Button variant="white" className="text-lg px-8 py-4 text-corp-blue">Hablar con un consultor</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
