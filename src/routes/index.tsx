import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GrowthChart } from "@/components/GrowthChart";

const IMG = (id: string) =>
  `https://media.base44.com/images/public/6b0ee9aa23692c9a56ce9d99/${id}.png/v1/fill/w_1024,h_1024,al_c,q_90,enc_auto,quality_auto/${id}.png`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BC Consultoria e Treinamentos · Hospedagem no DF" },
      { name: "description", content: "Imóveis selecionados, hotelaria, translado e atendimento especializado no Distrito Federal desde 2020." },
      { property: "og:title", content: "BC Consultoria e Treinamentos · Hospedagem no DF" },
      { property: "og:description", content: "Imóveis selecionados, hotelaria, translado e atendimento especializado no Distrito Federal desde 2020." },
      { property: "og:image", content: IMG("a71addb77d7e54288c0a9d99af0defc0_generated_671da0ab") },
      { name: "twitter:image", content: IMG("a71addb77d7e54288c0a9d99af0defc0_generated_671da0ab") },
      { name: "theme-color", content: "#0c0b09" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "LodgingBusiness", name: "BC Consultoria e Treinamentos", telephone: "+55 61 98228-2863", areaServed: "Distrito Federal", foundingDate: "2020", aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", bestRating: "5", ratingCount: "3500" } }) }],
  }),
  component: Index,
});

const WA = "https://wa.me/5561982282863?text=" + encodeURIComponent("Olá! Gostaria de contratar os serviços da BC Consultoria e Treinamentos.");
const waImovel = (n: string, m: string) =>
  "https://wa.me/5561982282863?text=" + encodeURIComponent(`Olá! Gostaria de informações sobre o imóvel "${n}" (${m}).`);

const servicos = [
  ["Hospedagem", "Opções de hospedagem em casas e apartamentos, com diferentes características para atender às necessidades de cada cliente."],
  ["Hotelaria", "Serviços de hotelaria com foco em conforto, praticidade, qualidade no atendimento e uma excelente experiência durante a estadia."],
  ["Translado", "Soluções de transporte para nossos hóspedes, incluindo translado e possibilidade de carro à disposição durante a estadia."],
  ["Venda de imóveis", "Imóveis disponíveis para venda, para que interessados conheçam as propriedades e solicitem informações."],
  ["Aluguel de imóveis", "Imóveis para locação, com informações sobre localização, características, valores e condições."],
] as const;

const imoveis = [
  { nome: "Studio Alvorada 204", modo: "Hospedagem", local: "Asa Sul", tipo: "Apartamento studio", info: "1 quarto · 1 banheiro · 2 hóspedes", preco: "R$ 390", unid: "/diária", img: "2c58897423030e2fd73954540c414d2d_generated_dce14d43" },
  { nome: "Studio Jardim Lago Sul", modo: "Hospedagem", local: "Lago Sul", tipo: "Casa studio", info: "1 quarto · 1 banheiro · 3 hóspedes", preco: "R$ 690", unid: "/diária", img: "8a2099e0f4d6c2dd6375287e68b7f0c0_generated_c45ad11c" },
  { nome: "Apartamento Jardim", modo: "Aluguel", local: "Águas Claras", tipo: "Apartamento", info: "3 quartos · 2 banheiros", preco: "R$ 4.200", unid: "/mês", img: "60dbda95cd70dcc7552dc4db2491eb34_generated_e49fc790" },
  { nome: "Residência Asa Norte", modo: "Venda", local: "Asa Norte", tipo: "Apartamento", info: "3 quartos · 2 banheiros", preco: "R$ 980.000", unid: " à vista", img: "c04e901e2a4de141f46577a2c26e8064_generated_b66497fa" },
];

const viagens = [
  ["Viagens de negócios", "Studios com localização central, internet rápida e tudo pronto para trabalhar.", "dbcb2106e336b745d049345882f8b886_generated_1ade045c"],
  ["Para casais", "Ambientes íntimos, luz suave e detalhes que tornam cada noite especial.", "27bb890ef37d3de1d4351c0616888f79_generated_c65218c4"],
  ["Para famílias", "Unidades com cozinha completa e espaço para todas as idades.", "61c295c6117f262602e7b6f1a2d2657d_generated_12a730fc"],
  ["Longa estadia", "Estrutura completa para quem fica semanas e quer se sentir em casa.", "3f8bc54a8ebb2cd6739d81622df1b28b_generated_0a9fb644"],
] as const;

const destinos = [
  ["Brasília", 32, "f32cffe0c94975d1f8d4fd05f42f4abc_generated_f16fc171"],
  ["Águas Claras", 28, "bc79ce6741322772d80e68b14eabd54d_generated_a1d4fcc8"],
  ["Asa Norte", 34, "c04e901e2a4de141f46577a2c26e8064_generated_b66497fa"],
  ["Asa Sul", 26, "7d5cdabe212a0490bce8ab47e6a341b4_generated_f84feda9"],
  ["Lago Sul", 14, "cc90677458d86670dd5e783f5dde63c3_generated_e3ee3334"],
] as const;

const passos = [
  ["Escolha seu imóvel", "Explore studios e kitnets por destino, datas e número de hóspedes."],
  ["Selecione suas datas", "Confira a disponibilidade e o valor total antes de enviar o pedido."],
  ["Solicite sua reserva", "Nossa equipe confirma os detalhes e envia o link de pagamento seguro."],
  ["Aproveite sua estadia", "Check-in combinado, enxoval pronto e suporte por WhatsApp."],
] as const;

const avaliacoes = [
  ["Chegamos com duas crianças e a equipe deixou berço e cadeirinha prontos. A varanda virou nosso lugar preferido. Atendimento humano do começo ao fim.", "Heloísa Barreto", "Salvador · BA", "fae9daea8f6b1b4dfeb2f1db78f0dc6d_generated_96c034c8"],
  ["Viajei a trabalho e o studio em Águas Claras tinha tudo: internet estável, mesa boa e silêncio. A diferença está no cuidado com os detalhes.", "Rafael Menezes", "Belo Horizonte · MG", "19f62602d35fe015f0107f2d3ac22d77_generated_b60bd46c"],
  ["Ficamos cinco noites no Studio Jardim e foi impecável. O check-in foi tranquilo e a equipe respondeu em minutos. Já queremos voltar.", "Mariana Prado", "São Paulo · SP", "eded73e5a6fd1a5e4429ebd76c9a6f96_generated_8a3a1901"],
] as const;

const NAV = [["Sobre", "sobre"], ["Serviços", "servicos"], ["Imóveis", "imoveis"], ["Destinos", "destinos"], ["Proprietários", "proprietarios"], ["Contato", "contato"]] as const;

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-primary uppercase">{children}</p>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-serif text-4xl leading-tight md:text-5xl">{children}</h2>
);
const GoldBtn = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="bg-gold inline-flex items-center rounded-md px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5">
    {children}
  </a>
);

function Index() {
  const [modo, setModo] = useState("Todos");
  const [local, setLocal] = useState("Todos");
  const [destino, setDestino] = useState("Todos os destinos");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [hospedes, setHospedes] = useState("2");
  const buscar = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setModo("Todos");
    setLocal(destino === "Todos os destinos" ? "Todos" : destino);
    document.getElementById("imoveis")?.scrollIntoView({ behavior: "smooth" });
  };
  const lista = imoveis.filter((i) => (modo === "Todos" || i.modo === modo) && (local === "Todos" || i.local === local));

  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#topo"><img src="/bc-logo.png" alt="BC Consultoria — Hospedagem e Turismo" width={120} height={56} className="h-14 w-auto" /></a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {NAV.map(([l, id]) => (
              <a key={id} href={`#${id}`} className="transition-colors hover:text-primary">{l}</a>
            ))}
          </nav>
          <span className="hidden sm:block"><GoldBtn href={WA}>Contratar</GoldBtn></span>
          <details className="group relative md:hidden">
            <summary aria-label="Abrir menu" className="flex h-10 w-10 cursor-pointer list-none flex-col items-center justify-center gap-1.5 rounded-md border border-border">
              <i className="h-0.5 w-5 bg-foreground" /><i className="h-0.5 w-5 bg-foreground" /><i className="h-0.5 w-5 bg-foreground" />
            </summary>
            <nav className="absolute right-0 mt-3 flex w-56 flex-col rounded-xl border border-border bg-card p-2 shadow-2xl">
              {NAV.map(([l, id]) => (
                <a key={id} href={`#${id}`} onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className="rounded-md px-4 py-3 text-sm hover:bg-muted hover:text-primary">{l}</a>
              ))}
              <a href={WA} target="_blank" rel="noreferrer" className="bg-gold mt-2 rounded-md px-4 py-3 text-center text-sm font-semibold text-primary-foreground">Contratar</a>
            </nav>
          </details>
        </div>
      </header>

      <section id="topo" className="ambient">
        <img src={IMG("a71addb77d7e54288c0a9d99af0defc0_generated_671da0ab")} alt="Sala de estar sofisticada com vista para Brasília" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/80 to-transparent" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-28">
          <div>
            <Eyebrow>Desde 2020 · Distrito Federal e Entorno</Eyebrow>
            <h1 className="font-serif text-4xl leading-[1.1] sm:text-5xl md:text-6xl">
              Conectando pessoas a experiências de <em className="text-gold">hospedagem, conforto e praticidade.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Mais do que hospedagem, oferecemos soluções completas para sua estadia, com imóveis selecionados, serviços de hotelaria, translado e atendimento especializado.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <GoldBtn href={WA}>Falar no WhatsApp</GoldBtn>
              <a href="#imoveis" className="rounded-md border border-border px-6 py-3 text-sm font-semibold hover:border-primary">Ver imóveis</a>
            </div>
          </div>
          <img src="/bc-logo.png" alt="" className="mx-auto hidden w-full max-w-md drop-shadow-2xl md:block" />
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
          <form onSubmit={buscar} aria-label="Buscar hospedagem" className="rounded-2xl border border-white/40 bg-[#e9e3da]/80 p-1.5 shadow-2xl backdrop-blur-md">
            <div className="grid gap-px overflow-hidden rounded-xl bg-[#d9d2c7] md:grid-cols-[1.2fr_1fr_1fr_1fr_auto]">
              {([
                ["Destino", "busca-destino"],
                ["Check-in", "busca-checkin"],
                ["Check-out", "busca-checkout"],
                ["Hóspedes", "busca-hospedes"],
              ] as const).map(([rotulo, id]) => (
                <label key={id} htmlFor={id} className="block bg-white px-5 py-3.5 text-[#1c1a17]">
                  <span className="block text-[10px] font-medium tracking-[0.2em] text-[#6b655c] uppercase">{rotulo}</span>
                  {id === "busca-destino" && (
                    <select id={id} value={destino} onChange={(e) => setDestino(e.target.value)} className="mt-1 w-full bg-transparent text-base outline-none">
                      {["Todos os destinos", "Asa Sul", "Lago Sul", "Águas Claras", "Asa Norte"].map((d) => <option key={d}>{d}</option>)}
                    </select>
                  )}
                  {id === "busca-checkin" && (
                    <input id={id} type="date" value={checkin} max={checkout || undefined} onChange={(e) => setCheckin(e.target.value)} style={{ colorScheme: "light" }} className="mt-1 w-full bg-transparent text-base outline-none" />
                  )}
                  {id === "busca-checkout" && (
                    <input id={id} type="date" value={checkout} min={checkin || undefined} onChange={(e) => setCheckout(e.target.value)} style={{ colorScheme: "light" }} className="mt-1 w-full bg-transparent text-base outline-none" />
                  )}
                  {id === "busca-hospedes" && (
                    <select id={id} value={hospedes} onChange={(e) => setHospedes(e.target.value)} className="mt-1 w-full bg-transparent text-base outline-none">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "hóspede" : "hóspedes"}</option>)}
                    </select>
                  )}
                </label>
              ))}
              <button type="submit" className="flex items-center justify-center gap-2 bg-[#0f2e33] px-8 py-5 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#143b41]">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                Buscar imóveis
              </button>
            </div>
          </form>
          <p className="mt-6 text-center text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            4,9/5 · mais de 3.500 hóspedes <span className="mx-3 inline-block h-px w-10 bg-muted-foreground/50 align-middle" /> Reserva acompanhada por concierge
          </p>
        </div>
      </section>

      <section id="sobre" className="ambient">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:py-24 md:grid-cols-2">
          <div><Eyebrow>Sobre a BC</Eyebrow><H2>Desde 2020, conectando pessoas a experiências de hospedagem, conforto e praticidade.</H2></div>
          <div className="space-y-4 text-muted-foreground">
            <p>A BC atua desde 2020 nos segmentos de hospedagem, hotelaria, turismo e soluções imobiliárias.</p>
            <p>Oferecemos serviços para pessoas que buscam conforto, praticidade, segurança e comodidade durante suas viagens e estadias, com imóveis selecionados e atendimento especializado do primeiro contato ao check-out.</p>
          </div>
        </div>
      </section>

      <section id="servicos" className="ambient">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Eyebrow>Nossos serviços</Eyebrow><H2>Soluções completas para sua estadia</H2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {servicos.map(([t, d], i) => (
              <div key={t} className="reveal bg-card/90 p-6 transition-colors hover:bg-muted">
                <p className="num text-3xl text-primary">0{i + 1}</p>
                <h3 className="mt-4 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="imoveis" className="ambient">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Eyebrow>Disponibilidade</Eyebrow><H2>Encontre seu próximo imóvel</H2>
          <p className="mt-3 text-muted-foreground">Imóveis disponíveis para hospedagem, aluguel e venda. Filtre por modalidade e local.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {["Todos", "Hospedagem", "Aluguel", "Venda"].map((m) => (
              <button key={m} onClick={() => setModo(m)} className={`rounded-full border px-4 py-1.5 text-sm ${modo === m ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>{m}</button>
            ))}
            <label className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">Local
              <select value={local} onChange={(e) => setLocal(e.target.value)} className="rounded-md border border-border bg-card px-3 py-1.5 text-foreground">
                {["Todos", "Asa Sul", "Lago Sul", "Águas Claras", "Asa Norte"].map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lista.map((i) => (
              <article key={i.nome} className="reveal card-anim overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-4/3"><img src={IMG(i.img)} alt={i.nome} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute top-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs">{i.modo}</span>
                  <span className="absolute top-3 right-3 rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">{i.modo === "Venda" ? "À venda" : "Disponível"}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl">{i.nome}</h3>
                  <p className="text-sm text-muted-foreground">{i.tipo} · {i.local}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{i.info}</p>
                  <p className="mt-4 text-lg font-semibold text-primary">{i.preco}<span className="text-xs text-muted-foreground">{i.unid}</span></p>
                  <a href={waImovel(i.nome, i.modo)} target="_blank" rel="noreferrer" className="mt-4 block rounded-md border border-primary py-2 text-center text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground">Consultar</a>
                </div>
              </article>
            ))}
            {lista.length === 0 && <p className="text-muted-foreground">Nenhum imóvel com esses filtros.</p>}
          </div>
        </div>
      </section>

      <section className="ambient">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Eyebrow>Para cada viagem</Eyebrow><H2>Encontre o espaço ideal para sua viagem</H2>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {viagens.map(([t, d, img]) => (
              <div key={t} className="reveal group"><div className="overflow-hidden rounded-xl"><img src={IMG(img)} alt={t} loading="lazy" className="aspect-3/4 w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <h3 className="mt-4 font-serif text-xl">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="destinos" className="ambient">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Eyebrow>Onde estamos</Eyebrow><H2>Explore nossos destinos</H2>
          <p className="mt-3 text-muted-foreground">Atuamos em todo o Distrito Federal e Entorno, com imóveis nas regiões que mais pedem nossos hóspedes.</p>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {destinos.map(([n, q, img]) => (
              <div key={n} className="reveal card-anim group relative aspect-3/4 overflow-hidden rounded-xl">
                <img src={IMG(img)} alt={n} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-background/90 to-transparent" />
                <div className="absolute bottom-4 left-4"><h3 className="font-serif text-xl">{n}</h3><p className="text-sm text-primary">{q} imóveis</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="light">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Eyebrow>Como funciona</Eyebrow><H2>Quatro passos até a chave na mão.</H2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map(([t, d], i) => (
              <div key={t} className="reveal border-t border-primary/40 pt-6 transition-colors hover:border-primary"><p className="num text-4xl text-gold">0{i + 1}</p><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="proprietarios" className="ambient">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 md:grid-cols-2">
          <div>
            <Eyebrow>Para proprietários</Eyebrow>
            <H2>Seu imóvel pode <em className="text-gold">trabalhar por você.</em></H2>
            <p className="mt-4 text-muted-foreground">Conte com uma operação profissional para transformar seu imóvel em uma fonte de renda. Cuidamos de tudo, do anúncio ao check-out.</p>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {["Gestão de anúncios", "Precificação estratégica", "Atendimento aos hóspedes", "Gestão de reservas", "Organização da operação", "Acompanhamento de resultados"].map((x) => <li key={x} className="flex gap-2"><span className="text-primary">✓</span>{x}</li>)}
            </ul>
            <div className="mt-8"><GoldBtn href={WA}>Quero anunciar meu imóvel</GoldBtn></div>
          </div>
          <div className="relative">
            <img src={IMG("8e68f73d588ec7847ccef0de5865e494_generated_65eb9a3f")} alt="Apartamento bem cuidado, com chaves e enxoval" loading="lazy" className="aspect-4/5 w-full rounded-2xl object-cover" />
            <div className="absolute -bottom-6 left-4 md:-left-6 rounded-xl border border-border bg-card px-6 py-4 shadow-xl"><p className="num text-3xl text-gold">+120</p><p className="text-xs text-muted-foreground">imóveis sob gestão</p></div>
          </div>
        </div>
      </section>

      <section className="ambient border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Eyebrow>Nossa trajetória</Eyebrow>
          <GrowthChart />
        </div>
      </section>

      <section className="ambient">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Eyebrow>Avaliações</Eyebrow><H2>O que nossos hóspedes dizem</H2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {avaliacoes.map(([q, n, c, img]) => (
              <figure key={n} className="reveal card-anim rounded-xl border border-border bg-card/80 p-6">
                <p className="text-primary">★★★★★</p>
                <blockquote className="mt-4 text-sm leading-relaxed">“{q}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3"><img src={IMG(img)} alt={n} loading="lazy" className="h-10 w-10 rounded-full object-cover" /><div><p className="text-sm font-semibold">{n}</p><p className="text-xs text-muted-foreground">{c}</p></div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="ambient">
        <img src={IMG("43b5e98af2a2565237c0c1c95b8188c5_generated_308cad0d")} alt="Varanda ao anoitecer com vista para a cidade" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <div className="mx-auto max-w-3xl px-6 py-28 text-center">
          <Eyebrow>Contrate a BC Consultoria</Eyebrow><H2>Sua próxima estadia começa aqui.</H2>
          <p className="mt-4 text-muted-foreground">Fale direto com a nossa equipe pelo WhatsApp.</p>
          <a href={WA} target="_blank" rel="noreferrer" className="mt-6 block num text-3xl text-gold">(61) 9 8228-2863</a>
          <div className="mt-8"><GoldBtn href={WA}>Contratar pelo WhatsApp</GoldBtn></div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <img src="/bc-logo.png" alt="BC Consultoria — Hospedagem e Turismo" className="h-20 w-auto" loading="lazy" />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">Hospedagem, hotelaria, translado e soluções imobiliárias no Distrito Federal e Entorno desde 2020.</p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-primary uppercase">Navegação</p>
            <ul className="space-y-2 text-sm text-muted-foreground">{NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} className="hover:text-primary">{l}</a></li>)}</ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-primary uppercase">Contato</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href={WA} target="_blank" rel="noreferrer" className="num hover:text-primary">(61) 9 8228-2863</a></li>
              <li>Distrito Federal e Entorno</li>
              <li>Atendimento via WhatsApp</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} BC Consultoria e Treinamentos. Todos os direitos reservados.</div>
      </footer>

      <a href={WA} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp" className="wa-float fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-2xl transition-transform hover:scale-110">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>
      </a>
    </div>
  );
}
