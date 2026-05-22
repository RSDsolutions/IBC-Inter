import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle, Clock, Linkedin, Facebook, CheckCircle2 } from 'lucide-react';
import { Button, Badge } from '../components/ui/Globals';
import { motion } from 'motion/react';

const inputClass =
  'w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-navy-deep text-sm font-sans input-ring placeholder:text-slate-400 transition-all';

const selectClass =
  'w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-navy-deep text-sm font-sans input-ring transition-all appearance-none cursor-pointer';

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    cargo: '',
    telefono: '',
    email: '',
    ciudad: 'Quito',
    tamano: 'PYME (11–50)',
    area: 'Consultoría para PYMES',
    desafio: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = '593999999999';
    const message = encodeURIComponent(
      `Hola IBC! Me interesa una consulta.\n\nEmpresa: ${form.empresa}\nTamaño: ${form.tamano}\nCargo: ${form.cargo}\nÁrea de interés: ${form.area}\nCiudad: ${form.ciudad}\nDesafío: ${form.desafio}\n\nNombre: ${form.nombre} | WhatsApp: ${form.telefono} | Email: ${form.email}`
    );
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setSent(false);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex flex-col pt-20 bg-white-smoke">
      {/* Header */}
      <section className="bg-hero-gradient py-24 border-b border-navy-border text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-corp-blue/10 blur-[120px] pointer-events-none" />
        <div className="relative z-10">
          <Badge variant="sky" className="mb-4">Consulta Gratuita</Badge>
          <h1 className="text-4xl md:text-5xl font-sora font-bold text-white mb-4 mt-3">
            Agenda tu Consulta
          </h1>
          <p className="text-xl text-sky-accent font-sans max-w-2xl mx-auto">
            Gratuita, sin compromisos, orientada a resultados.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Form */}
            <motion.div
              className="lg:col-span-8 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="font-sora font-bold text-2xl text-navy-deep mb-2">Cuéntanos sobre tu empresa</h2>
              <p className="text-slate-500 font-sans text-sm mb-8">
                Completa el formulario y te contactaremos vía WhatsApp para agendar una reunión.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                      Nombre completo <span className="text-corp-blue">*</span>
                    </label>
                    <input
                      required
                      name="nombre"
                      onChange={handleChange}
                      placeholder="Juan Pérez"
                      className={inputClass}
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                      WhatsApp / Teléfono <span className="text-corp-blue">*</span>
                    </label>
                    <input
                      required
                      name="telefono"
                      onChange={handleChange}
                      placeholder="+593 99 999 9999"
                      className={inputClass}
                      type="tel"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                      Empresa / Emprendimiento <span className="text-corp-blue">*</span>
                    </label>
                    <input
                      required
                      name="empresa"
                      onChange={handleChange}
                      placeholder="Mi Empresa S.A."
                      className={inputClass}
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                      Email <span className="text-corp-blue">*</span>
                    </label>
                    <input
                      required
                      name="email"
                      onChange={handleChange}
                      placeholder="correo@empresa.com"
                      className={inputClass}
                      type="email"
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                      Cargo / Rol <span className="text-corp-blue">*</span>
                    </label>
                    <input
                      required
                      name="cargo"
                      onChange={handleChange}
                      placeholder="Gerente General"
                      className={inputClass}
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">Ciudad</label>
                    <select name="ciudad" onChange={handleChange} className={selectClass}>
                      <option>Quito</option>
                      <option>Guayaquil</option>
                      <option>Cuenca</option>
                      <option>Ambato</option>
                      <option>Loja</option>
                      <option>Otra ciudad</option>
                    </select>
                  </div>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                      Tamaño de la empresa
                    </label>
                    <select name="tamano" onChange={handleChange} className={selectClass}>
                      <option>Emprendimiento (1–10)</option>
                      <option>PYME (11–50)</option>
                      <option>PYME mediana (51–200)</option>
                      <option>Gran empresa (200+)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                      Área de interés <span className="text-corp-blue">*</span>
                    </label>
                    <select name="area" onChange={handleChange} className={selectClass}>
                      <option>Consultoría para PYMES</option>
                      <option>Plan de Negocio</option>
                      <option>Capacitación en Ventas</option>
                      <option>Marketing</option>
                      <option>Proyecto de Inversión</option>
                      <option>Seminario / Taller</option>
                      <option>No sé aún — necesito orientación</option>
                    </select>
                  </div>
                </div>

                {/* Desafío */}
                <div>
                  <label className="block text-sm font-semibold text-navy-deep mb-1.5">
                    ¿Qué desafío quieres resolver? <span className="text-corp-blue">*</span>
                  </label>
                  <textarea
                    required
                    name="desafio"
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe brevemente tu situación actual y qué resultado esperas..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <Button type="submit" className="w-full py-4 text-base gap-2">
                  <MessageCircle size={18} />
                  Enviar y Agendar por WhatsApp
                </Button>

                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-success-green text-sm font-sans bg-emerald-50 border border-success-green/20 rounded-xl p-3"
                  >
                    <CheckCircle2 size={16} />
                    Se abrió WhatsApp con tu mensaje. ¡Pronto te contactaremos!
                  </motion.div>
                )}
              </form>

              {/* Trust signals */}
              <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-center text-sm font-sans text-slate-500 font-medium">
                <span className="flex items-center gap-2 text-success-green">
                  <CheckCircle2 size={16} /> Sin compromisos
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" /> Confidencialidad garantizada
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={16} className="text-slate-400" /> Expertos con 10+ años
                </span>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="lg:col-span-4 flex flex-col gap-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
            >
              {/* Contact channels */}
              <div className="bg-navy-surface rounded-2xl border-t-4 border-t-corp-blue border border-navy-border p-7 text-white">
                <h3 className="font-sora font-bold text-xl mb-6">Canales de atención</h3>

                <div className="space-y-5 font-sans text-slate-300">
                  <a
                    href="https://wa.me/593999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-sky-accent transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-corp-blue text-white flex items-center justify-center shrink-0 group-hover:bg-corp-blue-hover transition-colors">
                      <MessageCircle size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">WhatsApp Directo</p>
                      <p className="text-xs text-slate-400">Respuesta en &lt; 2 horas</p>
                    </div>
                  </a>

                  <a
                    href="mailto:contacto@ibcinter.ec"
                    className="flex items-center gap-3 hover:text-sky-accent transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full border border-navy-border flex items-center justify-center shrink-0 group-hover:border-sky-accent/40 transition-colors">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-white">Email</p>
                      <p className="text-xs text-slate-400">contacto@ibcinter.ec</p>
                    </div>
                  </a>

                  <div className="flex gap-3 pt-4 border-t border-navy-border/50">
                    <a
                      href="#"
                      aria-label="LinkedIn"
                      className="w-10 h-10 rounded-lg border border-navy-border flex items-center justify-center hover:bg-navy-border/50 hover:border-sky-accent/30 transition-all"
                    >
                      <Linkedin size={18} className="text-sky-accent" />
                    </a>
                    <a
                      href="#"
                      aria-label="Facebook"
                      className="w-10 h-10 rounded-lg border border-navy-border flex items-center justify-center hover:bg-navy-border/50 hover:border-sky-accent/30 transition-all"
                    >
                      <Facebook size={18} className="text-sky-accent" />
                    </a>
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-navy-border flex items-start gap-4">
                  <Clock size={20} className="text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-sora font-semibold text-sm mb-1 text-white">Horarios</h4>
                    <p className="text-sm font-sans text-slate-400 mb-3">
                      Lunes a Viernes · 9:00 – 18:00
                    </p>
                    <Badge variant="green">Respondemos en &lt; 24h</Badge>
                  </div>
                </div>
              </div>

              {/* Free consult */}
              <div className="bg-amber-alert/8 border border-amber-alert/25 p-6 rounded-2xl">
                <Badge variant="amber">CONSULTA INICIAL 100% GRATUITA</Badge>
                <p className="font-sans text-sm text-slate-700 leading-relaxed mt-4">
                  Nuestra primera reunión de 30 minutos tiene como objetivo entender tu modelo de
                  negocio y diagnosticar cómo podemos aportar valor — sin costo alguno para ti.
                </p>
                <ul className="mt-4 space-y-2">
                  {['Sin compromiso de contratación', 'Diagnóstico honesto', 'Propuesta personalizada'].map((i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-600 text-sm font-sans">
                      <CheckCircle2 size={14} className="text-success-green shrink-0" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
