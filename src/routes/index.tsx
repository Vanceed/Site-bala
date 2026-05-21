import { createFileRoute } from "@tanstack/react-router";
import { Lock, Calendar, Shield, Briefcase, Phone, Diamond } from "lucide-react";
import clienteFoto from "@/assets/cliente-0412.jpg";
import clienteFoto2 from "@/assets/cliente-0838.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "G&C Enterprise — Logística emocional extraconjugal" },
      {
        name: "description",
        content:
          "Administração discreta e profissional de amantes para homens de múltiplos investimentos. Sua vida dupla, nossa prioridade.",
      },
      { property: "og:title", content: "G&C Enterprise" },
      {
        property: "og:description",
        content: "Excelência em logística emocional extraconjugal.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const slogans = [
  "Gerenciando agendas afetivas desde o primeiro 'boa noite sumida'.",
  "Sua vida dupla, nossa prioridade.",
  "Onde a fidelidade é somente com o cliente.",
  "Organização afetiva para homens de múltiplos investimentos.",
  "Maximizando relacionamentos, minimizando descobertas.",
];

const services = [
  {
    icon: Calendar,
    title: "Gestão de Agenda",
    desc: "Coordenação milimétrica de encontros, aniversários e datas comemorativas paralelas. Zero sobreposição.",
  },
  {
    icon: Shield,
    title: "Protocolo de Discrição",
    desc: "Criptografia de mensagens, álibis verificáveis e gestão de presença digital em múltiplas frentes.",
  },
  {
    icon: Diamond,
    title: "Presentes & Mimos",
    desc: "Curadoria personalizada por perfil. Joias, viagens, flores — sem repetição entre portfólios.",
  },
  {
    icon: Briefcase,
    title: "Consultoria de Crise",
    desc: "Resposta rápida a desconfianças, mensagens trocadas e encontros indesejados em vias públicas.",
  },
  {
    icon: Lock,
    title: "Cofre Digital",
    desc: "Armazenamento blindado de conversas, fotos e registros financeiros fora do alcance doméstico.",
  },
  {
    icon: Phone,
    title: "Atendimento 24/7",
    desc: "Concierge dedicado para emergências noturnas, finais de semana e feriados em família.",
  },
];

const tiers = [
  {
    name: "Discreto",
    price: "R$ 4.900",
    cycle: "/mês",
    desc: "Para o cliente com até 2 portfólios ativos.",
    features: ["Gestão de até 2 agendas", "Atendimento comercial", "Relatório semanal", "Cofre digital básico"],
  },
  {
    name: "Executivo",
    price: "R$ 12.800",
    cycle: "/mês",
    desc: "Para múltiplas frentes e viagens frequentes.",
    features: [
      "Até 5 portfólios ativos",
      "Concierge 24/7",
      "Gestão de presentes",
      "Álibis verificáveis",
      "Consultoria de crise",
    ],
    featured: true,
  },
  {
    name: "Magnata",
    price: "Sob consulta",
    cycle: "",
    desc: "Operação ilimitada com equipe dedicada.",
    features: [
      "Portfólios ilimitados",
      "Gerente exclusivo",
      "Equipe jurídica de prontidão",
      "Operação internacional",
      "Sigilo absoluto",
    ],
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="border-b border-border/40 backdrop-blur sticky top-0 z-50 bg-background/80">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <Diamond className="w-5 h-5 text-gold" strokeWidth={1.5} />
            <span className="font-display text-xl tracking-tight">
              G<span className="text-gold">&</span>C
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground ml-2 hidden sm:inline">
              Enterprise
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#servicos" className="text-muted-foreground hover:text-foreground transition">Serviços</a>
            <a href="#planos" className="text-muted-foreground hover:text-foreground transition">Planos</a>
            <a href="#manifesto" className="text-muted-foreground hover:text-foreground transition">Manifesto</a>
            <a href="#contato" className="text-muted-foreground hover:text-foreground transition">Contato</a>
          </nav>
          <a
            href="#contato"
            className="text-xs uppercase tracking-widest border border-gold text-gold px-4 py-2 hover:bg-gold hover:text-gold-foreground transition"
          >
            Consulta privada
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden grain">
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-32 md:pt-36 md:pb-44 relative">
          <div className="text-[11px] uppercase tracking-[0.4em] text-gold mb-8">
            est. discrição absoluta
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] max-w-5xl">
            Excelência em <span className="italic text-gold-gradient">logística emocional</span> extraconjugal.
          </h1>
          <p className="mt-10 max-w-xl text-lg text-muted-foreground leading-relaxed">
            A G&C Enterprise administra portfólios afetivos paralelos com a mesma seriedade
            com que seu private banker administra seu patrimônio. Discrição, eficiência e
            zero margem para imprevistos.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="#contato"
              className="bg-gold text-gold-foreground px-8 py-4 text-sm uppercase tracking-widest font-medium hover:opacity-90 transition"
            >
              Agendar reunião reservada
            </a>
            <a
              href="#servicos"
              className="border border-border px-8 py-4 text-sm uppercase tracking-widest text-foreground hover:border-gold transition"
            >
              Conhecer serviços
            </a>
          </div>

          {/* Floating slogan ticker */}
          <div className="mt-24 border-t border-b border-border/50 py-6 overflow-hidden">
            <div className="flex gap-16 animate-[scroll_40s_linear_infinite] whitespace-nowrap">
              {[...slogans, ...slogans].map((s, i) => (
                <span key={i} className="text-sm text-muted-foreground italic">
                  <span className="text-gold mr-4">◆</span>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
        <style>{`@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      </section>

      {/* Manifesto */}
      <section id="manifesto" className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-32 text-center">
          <div className="text-[11px] uppercase tracking-[0.4em] text-gold mb-6">Manifesto</div>
          <p className="font-display text-3xl md:text-5xl leading-tight">
            "Gerenciando agendas afetivas desde o primeiro
            <span className="italic text-gold-gradient"> 'boa noite sumida'</span>."
          </p>
          <p className="mt-12 text-muted-foreground max-w-2xl mx-auto">
            Fundada para servir aos homens que entenderam, cedo ou tarde, que o coração
            pede diversificação. Tratamos cada portfólio com a discrição de um cartório suíço
            e a precisão de uma agência de inteligência.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="border-t border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div>
              <div className="text-[11px] uppercase tracking-[0.4em] text-gold mb-4">Serviços</div>
              <h2 className="font-display text-4xl md:text-6xl max-w-2xl">
                Maximizando relacionamentos, <em className="text-gold-gradient">minimizando descobertas</em>.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Um portfólio completo de soluções para a gestão profissional da sua vida afetiva paralela.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-background p-10 hover:bg-card transition group"
              >
                <s.icon className="w-7 h-7 text-gold mb-8 group-hover:scale-110 transition" strokeWidth={1.2} />
                <h3 className="font-display text-2xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { n: "847", l: "Portfólios ativos" },
            { n: "100%", l: "Discrição preservada" },
            { n: "0", l: "Descobertas registradas" },
            { n: "24/7", l: "Concierge dedicado" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-5xl md:text-6xl text-gold-gradient">{s.n}</div>
              <div className="mt-3 text-[11px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section id="planos" className="border-t border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <div className="text-center mb-20">
            <div className="text-[11px] uppercase tracking-[0.4em] text-gold mb-4">Planos</div>
            <h2 className="font-display text-4xl md:text-6xl">
              Sua vida dupla, <em className="text-gold-gradient">nossa prioridade</em>.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`p-10 border ${
                  t.featured
                    ? "border-gold bg-background relative shadow-[0_0_60px_-20px] shadow-gold/30"
                    : "border-border bg-background/50"
                }`}
              >
                {t.featured && (
                  <div className="absolute -top-3 left-10 bg-gold text-gold-foreground text-[10px] uppercase tracking-widest px-3 py-1">
                    Recomendado
                  </div>
                )}
                <h3 className="font-display text-3xl">{t.name}</h3>
                <p className="text-sm text-muted-foreground mt-2 min-h-[2.5rem]">{t.desc}</p>
                <div className="mt-8 flex items-baseline gap-1">
                  <span className="font-display text-4xl text-gold-gradient">{t.price}</span>
                  <span className="text-muted-foreground text-sm">{t.cycle}</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-3 text-muted-foreground">
                      <span className="text-gold mt-1">◆</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contato"
                  className={`mt-10 block text-center py-3 text-xs uppercase tracking-widest transition ${
                    t.featured
                      ? "bg-gold text-gold-foreground hover:opacity-90"
                      : "border border-border hover:border-gold"
                  }`}
                >
                  Solicitar
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-32">
          <div className="text-[11px] uppercase tracking-[0.4em] text-gold mb-10 text-center">
            Depoimentos verificados
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                quote: "Serviço de qualidade, uso frequentemente, já me salvou várias vezes.",
                photo: clienteFoto,
                code: "0412",
                meta: "Plano Executivo · Bahia",
              },
              {
                quote:
                  "Essa iniciativa caiu como uma luva na minha vida, agora não tenho mais dor de cabeça para trair minha mulher.",
                photo: clienteFoto2,
                code: "0838",
                meta: "Plano Magnata · Bahia",
              },
            ].map((t) => (
              <figure
                key={t.code}
                className="bg-card border border-border p-10 md:p-12 relative flex flex-col"
              >
                <div className="absolute -top-8 left-10 text-gold font-display text-7xl leading-none">"</div>
                <blockquote className="font-display text-xl md:text-2xl italic leading-snug flex-1">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-5 pt-8 border-t border-border">
                  <img
                    src={t.photo}
                    alt={`Cliente verificado #${t.code} da G&C Enterprise`}
                    className="w-16 h-16 rounded-full object-cover border border-gold grayscale"
                  />
                  <div>
                    <div className="font-display text-lg">
                      Cliente <span className="text-gold">#{t.code}</span>
                    </div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                      {t.meta}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contato" className="border-t border-border bg-card/30">
        <div className="max-w-4xl mx-auto px-6 py-32 text-center">
          <div className="text-[11px] uppercase tracking-[0.4em] text-gold mb-6">Consulta privada</div>
          <h2 className="font-display text-4xl md:text-6xl">
            Onde a fidelidade é <em className="text-gold-gradient">somente com o cliente</em>.
          </h2>
          <p className="mt-8 text-muted-foreground max-w-xl mx-auto">
            Atendemos por indicação e mediante NDA. Sua primeira consulta é confidencial,
            sem registro e cobrada apenas em caso de contratação.
          </p>
          <form className="mt-12 max-w-md mx-auto space-y-3">
            <input
              type="text"
              placeholder="Codinome preferido"
              className="w-full bg-background border border-border px-5 py-4 text-sm focus:outline-none focus:border-gold transition"
            />
            <input
              type="text"
              placeholder="Contato seguro (Signal / Telegram)"
              className="w-full bg-background border border-border px-5 py-4 text-sm focus:outline-none focus:border-gold transition"
            />
            <button
              type="button"
              className="w-full bg-gold text-gold-foreground py-4 text-xs uppercase tracking-widest font-medium hover:opacity-90 transition"
            >
              Iniciar conversa cifrada
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Diamond className="w-4 h-4 text-gold" strokeWidth={1.5} />
            <span>© G&C Enterprise — Todos os portfólios reservados.</span>
          </div>
          <div className="italic">
            Sátira. Nenhum relacionamento foi gerenciado durante a produção deste site.
          </div>
        </div>
      </footer>
    </div>
  );
}
