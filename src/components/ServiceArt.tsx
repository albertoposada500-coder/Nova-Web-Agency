import { Instagram, Search, ShoppingCart } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

/* Ilustraciones animadas de cada servicio. Solo usan transform y opacity (CSS en index.css, bloque "sv-"). */

function Web() {
  return (
    <div className="sv-float absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-white/15 bg-[#0d1220] shadow-[0_18px_40px_rgba(0,0,0,.5)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3 py-2">
        <i className="h-1.5 w-1.5 rounded-full bg-[#ff7a45]" /><i className="h-1.5 w-1.5 rounded-full bg-white/25" /><i className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="ml-2 h-2 flex-1 rounded-full bg-white/10" />
      </div>
      <div className="flex gap-3 p-3">
        <div className="h-16 w-16 flex-none rounded-lg bg-[linear-gradient(135deg,#ff7a45,#7a2a12)]" />
        <div className="flex-1 space-y-1.5 pt-0.5">
          <span className="block h-2 w-4/5 rounded-full bg-white/70" />
          <span className="block h-2 w-3/5 rounded-full bg-white/25" />
          <span className="sv-pulse mt-2 inline-flex items-center gap-1 rounded-full bg-[#DB5227] px-2.5 py-1 text-[10px] font-bold text-white"><ShoppingCart className="h-3 w-3" />Comprar</span>
        </div>
      </div>
    </div>
  );
}

function Panel() {
  const barras = [42, 68, 54, 86, 62, 96];
  return (
    <div className="absolute inset-x-[11%] bottom-0 top-[14%] flex items-end gap-[6%]">
      {barras.map((h, i) => (
        <span key={i} className="sv-bar flex-1 rounded-t-md" style={{ height: `${h}%`, animationDelay: `${i * 0.18}s`, background: i === barras.length - 1 ? 'linear-gradient(180deg,#ff7a45,#DB5227)' : 'linear-gradient(180deg,rgba(126,184,232,.9),rgba(2,54,97,.9))' }} />
      ))}
      <span className="sv-float absolute left-0 top-0 rounded-full border border-[#4ade80]/40 bg-[#4ade80]/15 px-2.5 py-1 text-[11px] font-bold text-[#7be3a6]">+24%</span>
    </div>
  );
}

function Flujo() {
  return (
    <svg viewBox="0 0 300 140" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <path id="sv-l1" d="M54 70 C 100 20, 110 20, 150 70" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="1.5" strokeDasharray="4 5" className="sv-dash" />
      <path id="sv-l2" d="M150 70 C 190 120, 200 120, 246 70" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="1.5" strokeDasharray="4 5" className="sv-dash" />
      <circle r="4" fill="#ff7a45"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#sv-l1" /></animateMotion></circle>
      <circle r="4" fill="#7eb8e8"><animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite"><mpath href="#sv-l2" /></animateMotion></circle>
      <circle cx="54" cy="70" r="22" fill="#0f2a1d" stroke="#25D366" strokeOpacity=".6" />
      <path transform="translate(42 58)" fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      <g className="sv-spin" style={{ transformOrigin: '150px 70px' }}><circle cx="150" cy="70" r="30" fill="none" stroke="#DB5227" strokeOpacity=".5" strokeDasharray="3 7" /></g>
      <circle cx="150" cy="70" r="22" fill="#1a1210" stroke="#ff7a45" />
      <path transform="translate(138 58)" fill="#fff" d="M12 0C12.6 7.5 16.5 11.4 24 12 16.5 12.6 12.6 16.5 12 24 11.4 16.5 7.5 12.6 0 12 7.5 11.4 11.4 7.5 12 0Z" />
      <circle cx="246" cy="70" r="22" fill="#0c1a2b" stroke="#7eb8e8" strokeOpacity=".7" />
      <text x="246" y="77" textAnchor="middle" fontSize="20" fontWeight="800" fill="#7eb8e8">$</text>
    </svg>
  );
}

function Agente() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-[9%]">
      <span className="sv-in ml-auto rounded-2xl rounded-br-md bg-[#005c4b] px-3 py-1.5 text-[12px] font-medium text-white" style={{ animationDelay: '.2s' }}>¿Hacen domicilios?</span>
      <span className="sv-in flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-[#1f2c34] px-3 py-2.5" style={{ animationDelay: '.9s' }}>
        {[0, 1, 2].map((d) => <i key={d} className="sv-dot h-1.5 w-1.5 rounded-full bg-[#c7d0d8]" style={{ animationDelay: `${d * 0.18}s` }} />)}
      </span>
      <div className="mt-1 flex gap-2">
        <span className="sv-float flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon size={16} /></span>
        <span className="sv-float flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#f9ce34,#ee2a7b,#6228d7)] text-white" style={{ animationDelay: '.5s' }}><Instagram className="h-4 w-4" /></span>
        <span className="sv-float flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black text-white" style={{ animationDelay: '1s' }}>
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
        </span>
      </div>
    </div>
  );
}

function Buscar() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-[9%]">
      <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-3 py-2">
        <Search className="h-3.5 w-3.5 flex-none text-[#ff7a45]" />
        <span className="sv-type overflow-hidden whitespace-nowrap text-[12px] font-medium text-white">heladería en Cartagena</span>
        <i className="sv-caret h-3.5 w-px bg-white" />
      </div>
      <div className="sv-in flex items-center gap-2 rounded-lg border border-[#ff7a45]/50 bg-[#DB5227]/15 px-3 py-2" style={{ animationDelay: '1.8s' }}>
        <span className="text-[11px] font-bold text-[#ff7a45]">1</span>
        <span className="text-[12px] font-semibold text-white">Tu negocio</span>
        <span className="ml-auto h-1.5 w-10 rounded-full bg-white/30" />
      </div>
      <div className="flex items-center gap-2 px-3 opacity-50"><span className="text-[11px] font-bold text-white/60">2</span><span className="h-1.5 w-24 rounded-full bg-white/30" /></div>
    </div>
  );
}

function Marca() {
  const colores = ['#DB5227', '#ff7a45', '#7eb8e8', '#023661', '#f1f4f7'];
  return (
    <div className="absolute inset-0 flex items-center justify-between px-[10%]">
      <span className="sv-float font-display text-[64px] font-bold leading-none tracking-tight text-white">A<span className="text-[#ff7a45]">a</span></span>
      <div className="flex flex-col items-end gap-3">
        <svg viewBox="0 0 24 24" className="sv-spin h-9 w-9" style={{ animationDuration: '14s' }} fill="#ff7a45"><path d="M12 0C12.6 7.5 16.5 11.4 24 12 16.5 12.6 12.6 16.5 12 24 11.4 16.5 7.5 12.6 0 12 7.5 11.4 11.4 7.5 12 0Z" /></svg>
        <div className="flex -space-x-1.5">
          {colores.map((c, i) => <i key={c} className="sv-pop h-7 w-7 rounded-full border-2 border-[#0d1220]" style={{ background: c, animationDelay: `${i * 0.25}s` }} />)}
        </div>
      </div>
    </div>
  );
}

const arte: Record<string, () => JSX.Element> = { ShoppingBag: Web, LayoutDashboard: Panel, Workflow: Flujo, Bot: Agente, Search: Buscar, Palette: Marca };

export default function ServiceArt({ icon, className = '' }: { icon: string; className?: string }) {
  const A = arte[icon];
  return (
    <div className={`sv-art relative overflow-hidden rounded-xl border border-white/10 bg-[#090d15] ${className}`} aria-hidden="true">
      {A && <A />}
    </div>
  );
}
