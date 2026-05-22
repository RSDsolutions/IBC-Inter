import React from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button } from '../components/ui/Globals';
import { GeometricGrid } from '../components/ui/SVGs';

export default function Post() {
  return (
    <div className="flex flex-col pt-20 bg-white-smoke">
      <section className="bg-navy-deep py-24 relative overflow-hidden">
        <GeometricGrid className="opacity-20 text-sky-accent" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Badge variant="sky">Estrategia</Badge>
          <h1 className="text-4xl md:text-5xl font-sora font-bold text-white mt-6 mb-8 leading-tight">
            5 errores que frenan el crecimiento de tu PYME
          </h1>
          <div className="flex items-center justify-center gap-4 text-slate-300 font-sans text-sm">
            <span className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-corp-blue"></div>
              IBC Inter EC
            </span>
            <span>·</span>
            <span>Oct 12, 2025</span>
            <span>·</span>
            <span>5 min read</span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 font-sans text-lg text-slate-700 leading-relaxed space-y-8">
          <p>
            Alcanzar el éxito en el mundo de los negocios no solo requiere de una buena idea, sino de una ejecución impecable. Muchas empresas en Ecuador alcanzan un nivel de ventas, pero luego se estancan.
          </p>
          
          <div className="bg-light-surface border-l-4 border-corp-blue p-6 rounded-r-xl my-10 italic text-navy-deep font-medium">
            "El crecimiento no ocurre por accidente; es el resultado de fuerzas trabajando en conjunto de manera estratégica."
          </div>
          
          <h2 className="font-sora font-bold text-navy-deep text-2xl mt-8">1. Falta de planificación a largo plazo</h2>
          <p>
            Muchos directivos dedican el 100% de su tiempo a la operación diaria ("apagar incendios") y olvidan dedicar tiempo a la estrategia.
          </p>
          
          <h2 className="font-sora font-bold text-navy-deep text-2xl mt-8">2. Ausencia de capacitación en el equipo comercial</h2>
          <p>
            Vender en 2025 no es igual que vender en 2015. El cliente investiga más, compara más y tiene menos paciencia.
          </p>
        </div>
      </section>

      <section className="bg-navy-surface py-16 text-center border-t border-navy-border mt-16">
         <div className="max-w-2xl mx-auto px-4">
            <h3 className="font-sora text-3xl font-bold text-white mb-6">¿Quieres aplicar esto en tu empresa?</h3>
            <Link to="/contacto">
              <Button>Habla con un consultor</Button>
            </Link>
         </div>
      </section>
    </div>
  );
}
