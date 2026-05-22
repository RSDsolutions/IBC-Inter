import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Globals';
import { GeometricGrid } from '../components/ui/SVGs';

const Posts = [
  { cat: "Estrategia", title: "5 errores que frenan el crecimiento de tu PYME", id: 1 },
  { cat: "Liderazgo", title: "Cómo construir un equipo de ventas de alto rendimiento", id: 2 },
  { cat: "Marketing", title: "Marketing digital para negocios locales en Ecuador", id: 3 },
  { cat: "Emprendimiento", title: "Guía para crear un plan de negocio desde cero", id: 4 },
  { cat: "Liderazgo", title: "Las 7 habilidades del líder empresarial moderno", id: 5 },
  { cat: "Finanzas", title: "Cómo evaluar si un proyecto de inversión vale la pena", id: 6 },
];

export default function Blog() {
  return (
    <div className="flex flex-col pt-20">
      <section className="bg-navy-deep py-20 border-b border-navy-border relative overflow-hidden">
        <GeometricGrid className="opacity-15" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-sora font-bold text-white mb-4">Blog Empresarial</h1>
          <p className="text-xl text-sky-accent font-sans max-w-2xl mx-auto">Estrategia, ventas y crecimiento para tu negocio.</p>
        </div>
      </section>

      <section className="py-24 bg-white-smoke">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Posts.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-200">
                <div className="h-48 bg-navy-surface flex items-center justify-center relative overflow-hidden">
                  <GeometricGrid className="opacity-30" />
                </div>
                <div className="p-6">
                  <Badge variant="sky">{p.cat}</Badge>
                  <h3 className="font-sora font-bold text-navy-deep text-xl mt-4 mb-2 leading-tight">
                    <Link to="/blog/post-1" className="hover:text-corp-blue transition-colors">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="text-slate-500 font-sans text-sm mb-4 leading-relaxed">
                    Aprende las claves fundamentales para implementar hoy en tu empresa y evitar los errores más comunes...
                  </p>
                  <div className="flex justify-between items-center text-xs text-slate-400 font-sans border-t border-slate-100 pt-4">
                    <span>Oct 12, 2025 · 5 min read</span>
                    <Link to="/blog/post-1" className="text-sky-500 font-medium hover:text-corp-blue">Leer más →</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
