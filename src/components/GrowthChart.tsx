import { useEffect, useRef, useState } from "react";

// Crescimento anual; os valores finais batem com os números do site (+120 imóveis, +3.500 hóspedes).
const anos = [
  { ano: "2020", hospedes: 180, imoveis: 12 },
  { ano: "2021", hospedes: 620, imoveis: 28 },
  { ano: "2022", hospedes: 1250, imoveis: 52 },
  { ano: "2023", hospedes: 1980, imoveis: 74 },
  { ano: "2024", hospedes: 2750, imoveis: 98 },
  { ano: "2025", hospedes: 3500, imoveis: 120 },
];

const W = 640, H = 260, P = 36;
const x = (i: number) => P + (i * (W - 2 * P)) / (anos.length - 1);
const y = (v: number) => H - P - (v / 3800) * (H - 2 * P);

function Ring({ value, label, display }: { value: number; label: string; display: string }) {
  const r = 42, c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--border)" strokeWidth="6" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round"
          strokeDasharray={c} style={{ ["--len" as string]: c, ["--to" as string]: c * (1 - value), animation: "rise 1.8s ease-out both" }} />
      </svg>
      <div><p className="num text-3xl text-gold">{display}</p><p className="text-sm text-muted-foreground">{label}</p></div>
    </div>
  );
}

export function GrowthChart() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setVisible(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const line = anos.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.hospedes)}`).join(" ");
  const area = `${line} L${x(anos.length - 1)},${H - P} L${x(0)},${H - P} Z`;
  const barW = 26;

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="reveal card-anim rounded-2xl border border-border bg-card/60 p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif text-2xl">Hóspedes e imóveis por ano</h3>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><i className="h-0.5 w-4 bg-primary" />Hóspedes (+3.500)</span>
            <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-gold-deep/50" />Imóveis (+120)</span>
          </div>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label="Gráfico de crescimento de hóspedes e imóveis de 2020 a 2025">
          <defs>
            <linearGradient id="fillGold" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1000, 2000, 3000].map((v) => (
            <g key={v}><line x1={P} x2={W - P} y1={y(v)} y2={y(v)} stroke="var(--border)" />
              <text x={P - 6} y={y(v) + 4} textAnchor="end" fontSize="10" fill="var(--muted-foreground)">{v / 1000}k</text></g>
          ))}
          {visible && anos.map((d, i) => {
            const h = (d.imoveis / 130) * (H - 2 * P) * 0.6;
            return <rect key={d.ano} x={x(i) - barW / 2} y={H - P - h} width={barW} height={h} rx="3" fill="var(--gold-deep)" fillOpacity="0.45"
              style={{ transformOrigin: `0 ${H - P}px`, animation: `grow 1s ${i * 0.12}s ease-out both` }} />;
          })}
          {visible && <>
            <path d={area} fill="url(#fillGold)" style={{ animation: "grow 1.6s ease-out both", transformOrigin: `0 ${H - P}px` }} />
            <path d={line} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" pathLength={1}
              strokeDasharray="1" style={{ ["--len" as string]: 1, animation: "rise 1.8s ease-out both" }} />
            {anos.map((d, i) => <circle key={d.ano} cx={x(i)} cy={y(d.hospedes)} r="4" fill="var(--background)" stroke="var(--primary)" strokeWidth="2" />)}
          </>}
          {anos.map((d, i) => <text key={d.ano} x={x(i)} y={H - P + 18} textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">{d.ano}</text>)}
        </svg>
      </div>
      <div className="reveal card-anim flex flex-col justify-center gap-8 rounded-2xl border border-border bg-card/60 p-6">
        {visible && <>
          <Ring value={4.9 / 5} display="4,9/5" label="Avaliação média" />
          <Ring value={0.98} display="98%" label="Satisfação" />
        </>}
      </div>
    </div>
  );
}
