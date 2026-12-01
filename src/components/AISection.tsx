import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe, Instagram } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { WHATSAPP_URL } from '@/lib/data';

/** Icono de TikTok (lucide no lo trae). */
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

/** Redes donde puede atender el agente. */
const canales = [
  { nombre: 'WhatsApp', icono: <WhatsAppIcon size={16} className="text-[#25D366]" /> },
  { nombre: 'Instagram', icono: <Instagram className="h-4 w-4 text-[#E8693F]" /> },
  { nombre: 'TikTok', icono: <TikTokIcon className="h-4 w-4 text-white" /> },
  { nombre: 'Tu web', icono: <Globe className="h-4 w-4 text-[#7eb8e8]" /> },
];

const chat = [
  { from: 'cliente', text: 'Hola, ¿hacen domicilios a Manga?' },
  { from: 'agente', text: '¡Hola! Sí, llegamos a Manga en unos 30 minutos. ¿Quieres ver el menú de hoy?' },
  { from: 'cliente', text: 'Sí, porfa' },
  { from: 'agente', text: 'Aquí está. ¿Te ayudo a armar tu pedido o prefieres que te recomiende algo?' },
];

/** El chat se escribe solo al llegar: el asistente muestra "escribiendo…" antes de cada respuesta. */
function ChatDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '-80px' });
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const timers: number[] = []; let at = 400;
    chat.forEach((m, i) => {
      if (m.from === 'agente') { timers.push(window.setTimeout(() => setTyping(true), at)); at += 1100; }
      timers.push(window.setTimeout(() => { setTyping(false); setShown(i + 1); }, at)); at += m.from === 'agente' ? 900 : 700;
    });
    return () => timers.forEach(clearTimeout);
  }, [seen]);
  return (
    <div ref={ref} className="space-y-2.5 px-4 py-5 min-h-[260px]">
      <AnimatePresence initial={false}>
        {chat.slice(0, shown).map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug ${
              m.from === 'cliente' ? 'ml-auto rounded-br-md bg-[#005c4b] text-white' : 'rounded-bl-md bg-[#1f2c34] text-[#e9edef]'
            }`}
          >
            {m.text}
          </motion.div>
        ))}
        {typing && (
          <motion.div key="typing" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex w-14 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-[#1f2c34] py-2.5">
            {[0, 1, 2].map((d) => (
              <motion.span key={d} animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 1, delay: d * 0.15 }}
                className="h-1.5 w-1.5 rounded-full bg-[#8696a0]" />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AISection() {
  return (
    <section id="inteligencia-artificial" className="relative overflow-hidden px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="absolute inset-0 bg-[#023661]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(219,82,39,0.24),transparent_34%),radial-gradient(circle_at_80%_80%,rgba(2,12,18,0.8),transparent_50%)]" />
      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="glass-card overflow-hidden border-white/15 bg-[#0A0C12]/45 p-7 sm:p-10 md:p-14"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="eyebrow">04 — Agentes de IA</span>
              <motion.h2 onViewportEnter={(e) => (e?.target as HTMLElement | undefined)?.classList.add('is-in')} viewport={{ once: true, margin: '-60px' }} className="nv-ul mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.75rem] leading-[1.1]">
                Un asistente que responde a tus clientes <span className="accent-word">mientras tú trabajas.</span>
              </motion.h2>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-[#c7d0d8] sm:text-lg">
                <p>Creamos agentes de inteligencia artificial que atienden por WhatsApp, Instagram, TikTok o en tu web las 24 horas: responden preguntas frecuentes, muestran productos y toman pedidos con la voz de tu marca.</p>
                <p>Tu equipo se concentra en lo importante y ningún cliente se queda esperando respuesta.</p>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Redes donde atiende el agente">
                {canales.map((c) => (
                  <li key={c.nombre} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm font-medium text-white">
                    {c.icono}
                    {c.nombre}
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                <WhatsAppIcon size={20} />
                Diseñar mi agente
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Conversación de ejemplo en lugar del icono de robot */}
            <div className="relative mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-[#0b141a] shadow-[0_30px_80px_rgba(0,0,0,0.45)] overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 bg-[#1f2c34]">
                <img src="/assets/images/logo-circular.png" alt="" aria-hidden="true" className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-semibold text-white">Asistente de tu negocio</div>
                  <div className="text-[11px] text-[#8fd9a8]">en línea</div>
                </div>
              </div>
              <ChatDemo />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
