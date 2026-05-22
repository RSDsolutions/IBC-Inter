import React from 'react';
import { Link } from 'react-router-dom';
import { NetworkPlaceholder, PersonPlaceholder, GeometricGrid } from '../components/ui/SVGs';
import { Button, Badge } from '../components/ui/Globals';
import { Target, Users, BookOpen, LineChart } from 'lucide-react';

export default function Nosotros() {
  return (
    <div className="flex flex-col pt-20 bg-white-smoke">
      <section className="bg-hero-gradient relative py-20 border-b border-navy-border overflow-hidden">
        <GeometricGrid className="opacity-15 text-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-sora font-bold text-white mb-4">Quiénes Somos</h1>
          <p className="text-xl text-sky-accent font-sans max-w-2xl mx-auto">Más de 10 años impulsando el crecimiento empresarial en Ecuador.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-navy-surface border-l-4 border-corp-blue rounded-r-2xl p-8 md:p-12 shadow-xl mb-24">
             <p className="font-sans italic text-2xl md:text-3xl font-medium text-white leading-relaxed">
               "Creemos que toda PYME ecuatoriana merece acceso a consultoría estratégica de calidad."
             </p>
             <p className="mt-6 text-sky-accent font-sora font-semibold text-lg">— IBC Inter EC</p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
             <div className="h-[400px]">
                <NetworkPlaceholder />
             </div>
             <div>
                <h2 className="text-3xl md:text-4xl font-sora font-bold text-navy-deep mb-6 leading-tight">Nacimos para democratizar la consultoría empresarial.</h2>
                <div className="space-y-4 font-sans text-lg text-slate-600 leading-relaxed">
                  <p>Observamos una brecha en Ecuador: grandes corporaciones contratando costosas consultoras internacionales, mientras las PYMES luchaban sin dirección estratégica accesible.</p>
                  <p>Así nació IBC. Nuestra metodología no está construida sobre libros de texto teóricos, sino sobre las trincheras del mercado ecuatoriano. Hablamos el idioma del emprendedor y del empresario local.</p>
                  <p>Nos dedicamos a transformar negocios estancados en máquinas rentables y predecibles.</p>
                </div>
             </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
              {[
                { icon: Target, t: "Estrategia con Propósito", d: "Cada recomendación está fundamentada en análisis y orientada a resultados medibles." },
                { icon: Users, t: "Cercanía Empresarial", d: "Hablamos el idioma del emprendedor ecuatoriano. Sin tecnicismos innecesarios." },
                { icon: BookOpen, t: "Formación Práctica", d: "Capacitamos con casos reales, metodologías probadas y aplicación inmediata." },
                { icon: LineChart, t: "Compromiso con el Crecimiento", d: "Nos alineamos con tus metas porque tu éxito es nuestro éxito." }
              ].map((v, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start">
                   <div className="w-12 h-12 bg-light-surface text-corp-blue rounded-xl flex items-center justify-center mb-6">
                      <v.icon size={24} />
                   </div>
                   <h3 className="font-sora font-semibold text-navy-deep text-xl mb-3">{v.t}</h3>
                   <p className="font-sans text-slate-600 leading-relaxed">{v.d}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      <section className="bg-navy-deep py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-4xl font-sora font-bold text-center mb-16">Nuestro Equipo</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { rol: "Consultor Senior", badg: "Estrategia" },
               { rol: "Especialista en Ventas", badg: "Comercial" },
               { rol: "Coordinadora de Capacitaciones", badg: "Formación" }
             ].map((t, i) => (
               <div key={i} className="bg-navy-surface border border-navy-border p-8 rounded-2xl text-center flex flex-col items-center">
                  <div className="w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-navy-border">
                    <PersonPlaceholder />
                  </div>
                  <h3 className="font-sora font-semibold text-xl mb-1">Nombre Apellido</h3>
                  <p className="text-sky-accent font-sans text-sm mb-4">{t.rol}</p>
                  <p className="text-slate-400 font-sans text-sm mb-6 leading-relaxed">Experto con años de experiencia liderando proyectos corporativos en el sector comercial.</p>
                  <Badge variant="sky">{t.badg}</Badge>
               </div>
             ))}
           </div>
        </div>
      </section>

      <section className="py-24 bg-light-surface border-y border-slate-200">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white border-t-4 border-t-corp-blue p-8 rounded-2xl shadow-sm">
                <h3 className="font-sora font-bold text-2xl text-navy-deep mb-4">Misión</h3>
                <p className="font-sans text-slate-700 leading-relaxed">Impulsar el crecimiento sostenible de empresas y emprendedores en Ecuador mediante consultoría estratégica, capacitación práctica y desarrollo de proyectos con resultados medibles.</p>
             </div>
             <div className="bg-white border-t-4 border-t-sky-accent p-8 rounded-2xl shadow-sm">
                <h3 className="font-sora font-bold text-2xl text-navy-deep mb-4">Visión</h3>
                <p className="font-sans text-slate-700 leading-relaxed">Ser la consultora empresarial de referencia en el Ecuador, reconocida por transformar PYMES en negocios competitivos, rentables y con proyección de crecimiento sostenido.</p>
             </div>
           </div>
         </div>
      </section>

      <section className="bg-cta-gradient py-24 text-center">
         <div className="max-w-2xl mx-auto px-4">
           <h2 className="text-4xl font-sora font-bold text-white mb-8">Tu empresa merece crecer. ¿Cuándo empezamos?</h2>
           <Link to="/contacto">
             <Button variant="white" className="text-corp-blue px-8 py-4 text-lg">Agendar consulta gratuita</Button>
           </Link>
         </div>
      </section>
    </div>
  );
}
