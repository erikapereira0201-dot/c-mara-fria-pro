import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Snowflake, Wrench, TrendingUp, Award, CheckCircle2, MapPin, Calendar, Users, DollarSign, ShieldCheck, Star, Flame, Timer, BadgePercent, BedDouble } from "lucide-react";
import heroImg from "@/assets/hero-camara-fria.jpg";
import praticoImg from "@/assets/curso-pratico.jpg";
import { WhatsAppCTA, FloatingWhatsApp } from "@/components/WhatsAppButton";

const BF_DEADLINE = "2026-11-30T23:59:59-03:00";
const BF_LABEL = "30/11";
const TURMA_DIAS = "02 a 05/12";
const VAGAS = "7";
const CIDADE = "Umuarama - PR";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Curso Câmara Fria Presencial em Umuarama-PR: turma de 02 a 05/12 com 20% OFF" },
      { name: "description", content: "Turma de 02 a 05/12 em Umuarama - PR, com alojamento na escola e apenas 7 vagas. Quem fechar a vaga em novembro paga 20% menos no curso presencial de câmara fria." },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Curso Câmara Fria Presencial em Umuarama-PR: 02 a 05/12, só 7 vagas" },
      { property: "og:description", content: "Aulas em Umuarama - PR com alojamento na escola. Feche em novembro e garanta 20% de desconto na turma de 02 a 05/12." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingWhatsApp />
      <BlackFridayBar />

      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Técnico em câmara fria" className="h-full w-full object-cover opacity-30" width={1536} height={1024} />
          <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl animate-float-up">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-bf-hot px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-bf-night shadow-hot">
                <Flame className="h-4 w-4" /> Black Friday · 20% OFF
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-frost/30 bg-cold-deep/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-frost backdrop-blur">
                <Snowflake className="h-4 w-4" /> Curso 100% Presencial
              </span>
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold uppercase leading-[1.05] sm:text-6xl lg:text-7xl">
              Domine <span className="text-primary">Câmara Fria</span> e multiplique seu faturamento
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Para técnicos que já atuam em <strong className="text-foreground">ar-condicionado</strong> ou <strong className="text-foreground">refrigeração doméstica</strong> e querem entrar no mercado mais lucrativo da refrigeração comercial e industrial.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <WhatsAppCTA large>Garantir minha vaga com 20% OFF</WhatsAppCTA>
              <span className="text-sm text-muted-foreground">⚡ Desconto para quem fechar a vaga em novembro</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold uppercase tracking-wider text-frost">
              <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-bf-hot" /> Turma {TURMA_DIAS}</span>
              <span className="flex items-center gap-2"><Users className="h-4 w-4 text-bf-hot" /> Apenas {VAGAS} vagas</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-bf-hot" /> {CIDADE}</span>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 max-w-xl">
              <Stat n="+10x" label="Mais lucro por serviço" />
              <Stat n="100%" label="Prática real" />
              <Stat n="1:1" label="Acompanhamento" />
            </div>
          </div>
        </div>
      </header>

      {/* DOR / IDENTIFICAÇÃO */}
      <section className="bg-gradient-ice py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="font-display text-3xl font-bold uppercase sm:text-5xl">
            Cansado de ganhar pouco fazendo manutenção de splits?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Enquanto você compete por orçamentos baixos em ar-condicionado residencial, técnicos especializados em câmara fria cobram <strong className="text-frost">por hora o que você cobra por dia</strong>. O mercado está sedento por profissionais qualificados.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: DollarSign, title: "Tickets altos", text: "Serviços de R$ 2.000 a R$ 15.000+ em manutenção e instalação." },
              { icon: TrendingUp, title: "Mercado em alta", text: "Supermercados, restaurantes, frigoríficos e indústrias precisam de você." },
              { icon: ShieldCheck, title: "Pouca concorrência", text: "Poucos técnicos dominam câmara fria. Vire referência na sua região." },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-card/60 p-6 text-left shadow-card backdrop-blur">
                <b.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 font-display text-xl font-semibold uppercase">{b.title}</h3>
                <p className="mt-2 text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2 lg:items-center">
          <div>
            <img src={praticoImg} alt="Aula prática de refrigeração" className="rounded-2xl shadow-card" loading="lazy" width={1024} height={1024} />
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Este curso é pra você</span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase sm:text-4xl">Se você já trabalha (ou trabalhou) com refrigeração</h2>
            <ul className="mt-8 space-y-4">
              {[
                "Técnico em ar-condicionado residencial ou comercial split",
                "Profissional de refrigeração doméstica (geladeira, freezer)",
                "Já trabalhou na área e quer voltar com diferencial",
                "Quer sair da rotina de pequenos serviços e crescer",
                "Busca um nicho rentável e com pouca concorrência",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <WhatsAppCTA>Quero saber mais</WhatsAppCTA>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE VOCÊ APRENDE */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Conteúdo programático</span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase sm:text-5xl">O que você vai dominar</h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Wrench, t: "Dimensionamento", d: "Cálculo de carga térmica, escolha de equipamentos e gases refrigerantes." },
              { icon: Snowflake, t: "Instalação completa", d: "Linha frigorífica, isolamento, painéis, evaporadores e condensadores." },
              { icon: Award, t: "Manutenção preventiva", d: "Rotinas que geram contratos mensais recorrentes com clientes fixos." },
              { icon: TrendingUp, t: "Diagnóstico avançado", d: "Identificação rápida de falhas em sistemas comerciais e industriais." },

              { icon: DollarSign, t: "Precificação", d: "Como orçar, fechar contratos e cobrar o valor justo pelo seu trabalho." },
            ].map((m) => (
              <div key={m.t} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-primary/50">
                <m.icon className="h-9 w-9 text-primary transition group-hover:scale-110" />
                <h3 className="mt-4 font-display text-xl font-semibold uppercase">{m.t}</h3>
                <p className="mt-2 text-muted-foreground">{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS PRESENCIAL */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="font-display text-3xl font-bold uppercase sm:text-5xl">Por que <span className="text-primary">presencial</span> faz toda diferença</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Câmara fria não se aprende assistindo vídeo. Você precisa colocar a mão na massa, sentir o equipamento, errar e acertar com o instrutor do seu lado.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { icon: Users, t: "Turmas reduzidas", d: `Apenas ${VAGAS} alunos por turma: atenção individual garantida` },
              { icon: Wrench, t: "Bancada real", d: "Equipamentos profissionais em funcionamento" },
              { icon: Award, t: "Certificado", d: "Comprove sua qualificação no mercado" },
            ].map((d) => (
              <div key={d.t} className="rounded-2xl bg-gradient-ice p-8 shadow-card">
                <d.icon className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-4 font-display text-xl font-bold uppercase">{d.t}</h3>
                <p className="mt-2 text-muted-foreground">{d.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL E ALOJAMENTO */}
      <section className="bg-gradient-ice py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-10 rounded-3xl border border-border bg-card/60 p-8 shadow-card backdrop-blur sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">Onde acontece</span>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">
                Aulas em <span className="text-primary">{CIDADE}</span>, com <span className="text-primary">alojamento na escola</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Vem de outra cidade? A escola tem alojamento no local: você chega, fica e aproveita os dias de curso focado só em câmara fria, sem correria de hotel e deslocamento.
              </p>
              <div className="mt-7">
                <WhatsAppCTA>Perguntar sobre o alojamento</WhatsAppCTA>
              </div>
            </div>
            <div className="grid gap-4">
              {[
                { icon: MapPin, t: CIDADE, d: "Aulas presenciais na escola" },
                { icon: BedDouble, t: "Alojamento na escola", d: "Fique no local durante o curso" },
                { icon: Calendar, t: `Turma ${TURMA_DIAS}`, d: `Apenas ${VAGAS} vagas` },
              ].map((i) => (
                <div key={i.t} className="flex items-start gap-4 rounded-2xl border border-border bg-background/60 p-5">
                  <i.icon className="h-8 w-8 flex-shrink-0 text-primary" />
                  <div>
                    <h3 className="font-display text-lg font-bold uppercase">{i.t}</h3>
                    <p className="text-sm text-muted-foreground">{i.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OFERTA BLACK FRIDAY */}
      <section id="oferta" className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-bf" />
        <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-bf-hot/15 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-4">
          <div className="overflow-hidden rounded-3xl border border-bf-hot/40 bg-bf-night/85 shadow-hot">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-bf-hot px-5 py-3">
              <span className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-widest text-bf-night">
                <BadgePercent className="h-5 w-5" /> Condição Black Friday
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-bf-night/80">Só para quem fechar em novembro</span>
            </div>
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
              <div>
                <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] sm:text-6xl">
                  <span className="text-bf-hot">20% de desconto</span>
                  <br />na sua vaga
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">
                  Você já tem a base em refrigeração. O que falta é entrar no mercado de câmara fria — e fechando em novembro você entra <strong className="text-foreground">pagando 20% menos</strong> pelo mesmo curso presencial, na turma de {TURMA_DIAS}.
                </p>
                <ul className="mt-7 space-y-3">
                  {[
                    "20% OFF no valor do curso para quem fechar a vaga em novembro",
                    `Turma de ${TURMA_DIAS} com apenas ${VAGAS} vagas, preenchidas por ordem de confirmação`,
                    "Quem deixa essa turma passar, chega no ano que vem sem a especialização",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-bf-hot" />
                      <span className="text-lg">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-bf-hot/30 bg-background/60 p-6 text-center">
                <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-bf-hot">
                  <Timer className="h-4 w-4" /> Desconto válido até {BF_LABEL}
                </p>
                <div className="mt-4">
                  <Countdown deadline={BF_DEADLINE} />
                </div>
                <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-frost">
                  Turma {TURMA_DIAS} · apenas {VAGAS} vagas
                </p>
                <p className="mt-2 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-frost">
                  <MapPin className="h-4 w-4 text-bf-hot" /> {CIDADE} · alojamento na escola
                </p>
                <div className="mt-6">
                  <WhatsAppCTA large className="w-full">Quero meu desconto</WhatsAppCTA>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Chame no WhatsApp e peça o <strong className="text-foreground">desconto de Black Friday</strong> — a equipe confirma o valor da sua vaga na hora.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold uppercase sm:text-4xl">Quem fez, recomenda</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { n: "Carlos M.", c: "Trabalhava só com split. Hoje atendo 4 supermercados em contrato mensal.", r: "Técnico há 8 anos" },
              { n: "Rodrigo S.", c: "O curso pagou em 2 serviços. A diferença prática é absurda.", r: "Refrigeração doméstica" },
              { n: "Anderson P.", c: "Sai da aula já fechando o primeiro orçamento de câmara. Recomendo demais.", r: "Autônomo" },
            ].map((t) => (
              <div key={t.n} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="mt-4 text-lg leading-relaxed">"{t.c}"</p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-display font-semibold uppercase">{t.n}</p>
                  <p className="text-sm text-muted-foreground">{t.r}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-bf-hot px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-bf-night shadow-hot">
            <Flame className="h-4 w-4" /> Black Friday · 20% OFF para quem fechar em novembro
          </span>
          <Snowflake className="mx-auto mt-6 h-12 w-12 text-frost animate-pulse" />
          <h2 className="mt-6 font-display text-4xl font-bold uppercase leading-tight sm:text-6xl">
            A turma de <span className="text-primary">{TURMA_DIAS}</span> tem só {VAGAS} vagas
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Fale agora no WhatsApp, feche em novembro com <strong className="text-foreground">20% de desconto</strong> e comece a atender câmara fria — o nicho que paga mais na sua região.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <Countdown deadline={BF_DEADLINE} />
            <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Desconto válido para vagas fechadas até {BF_LABEL}
            </p>
          </div>
          <div className="mt-10 flex flex-col items-center gap-6">
            <WhatsAppCTA large>Quero minha vaga com 20% OFF</WhatsAppCTA>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">

              <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> Turma {TURMA_DIAS}</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {CIDADE}</span>
              <span className="flex items-center gap-2"><BedDouble className="h-4 w-4 text-primary" /> Alojamento na escola</span>
              <span className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> Só {VAGAS} vagas</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Curso Câmara Fria Presencial · {CIDADE}. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

function BlackFridayBar() {
  return (
    <div className="relative z-40 bg-bf-hot">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-bf-night sm:text-sm">
        <span className="flex items-center gap-2">
          <Flame className="h-4 w-4" /> Black Friday
        </span>
        <span>20% OFF no curso Câmara Fria Presencial</span>
        <span className="opacity-80">· turma {TURMA_DIAS} · só {VAGAS} vagas · {CIDADE}</span>
      </div>
    </div>
  );
}

function Countdown({ deadline }: { deadline: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(deadline).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [deadline]);

  const units =
    left === null
      ? [
          { label: "dias", value: "–" },
          { label: "horas", value: "–" },
          { label: "min", value: "–" },
          { label: "seg", value: "–" },
        ]
      : [
          { label: "dias", value: String(Math.floor(left / 86400000)) },
          { label: "horas", value: String(Math.floor(left / 3600000) % 24).padStart(2, "0") },
          { label: "min", value: String(Math.floor(left / 60000) % 60).padStart(2, "0") },
          { label: "seg", value: String(Math.floor(left / 1000) % 60).padStart(2, "0") },
        ];

  return (
    <div className="flex justify-center gap-2 sm:gap-3">
      {units.map((u) => (
        <div key={u.label} className="min-w-16 rounded-xl border border-bf-hot/30 bg-bf-night/70 px-3 py-2">
          <p className="font-display text-2xl font-bold tabular-nums text-bf-hot sm:text-3xl">{u.value}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{u.label}</p>
        </div>
      ))}
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-bold text-primary sm:text-3xl">{n}</p>
      <p className="text-xs text-muted-foreground sm:text-sm">{label}</p>
    </div>
  );
}
