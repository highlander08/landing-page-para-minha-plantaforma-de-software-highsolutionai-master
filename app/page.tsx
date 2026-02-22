"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const colors = {
  primary: "#0F4C75",
  teal: "#2EC4B6",
  accent: "#F9C74F",
  graphite: "#1F2937",
  grayLight: "#E5E7EB",
  white: "#FFFFFF",
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cases = [
  { id: 1, title: "E-commerce +47% Faturamento", desc: "Redução de 30% em custos com automação de IA.", img: "/bc.jpg" },
  { id: 2, title: "Startup Tech -62% Tempo", desc: "Visibilidade triplicada e processos 62% mais rápidos.", img: "/bd.jpg" },
  { id: 3, title: "Indústria -40% Custos", desc: "Otimização de suprimentos com análise preditiva.", img: "/case3.jpg" },
  { id: 4, title: "Serviços +120% Leads", desc: "Marketing impulsionado por IA personalizada.", img: "/case4.jpg" },
  { id: 5, title: "Consultoria Escala Rápida", desc: "Automação total de agendamentos e follow-ups.", img: "/case5.jpg" },
];

// ─── Parallax Divider ─────────────────────────────────────────────────────────
type ParallaxDividerProps = {
  imageUrl: string;
  overlayColor?: string;
  height?: number;
  overlayOpacity?: number;
};

function ParallaxDivider({
  imageUrl,
  overlayColor = "000000",
  height = 160,
  overlayOpacity = 0.60,
}: ParallaxDividerProps) {
  return (
    <div className="w-full relative overflow-hidden" style={{ height }}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('${imageUrl}')`,
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, #${overlayColor}CC 0%, rgba(${hexToRgb(overlayColor)}, ${overlayOpacity}) 40%, rgba(${hexToRgb(overlayColor)}, ${overlayOpacity}) 60%, #${overlayColor}CC 100%)`,
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-24 h-0.5 rounded-full opacity-60" style={{ backgroundColor: colors.teal }} />
      </div>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const n = parseInt(hex, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
// ──────────────────────────────────────────────────────────────────────────────

export default function Home() {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [isAtStart, setIsAtStart] = React.useState(true);
  const [isAtEnd, setIsAtEnd] = React.useState(false);

  const checkScrollPosition = React.useCallback(() => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setIsAtStart(scrollLeft <= 0);
    setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 10);
  }, []);

  React.useEffect(() => {
    const ref = carouselRef.current;
    if (ref) {
      checkScrollPosition();
      ref.addEventListener("scroll", checkScrollPosition);
      window.addEventListener("resize", checkScrollPosition);
      return () => {
        ref.removeEventListener("scroll", checkScrollPosition);
        window.removeEventListener("resize", checkScrollPosition);
      };
    }
  }, [checkScrollPosition]);

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.grayLight, color: colors.graphite }}>

      {/* Hero com Parallax */}
      <section
        className="h-screen relative flex items-center justify-center bg-cover bg-center parallax-hero"
        style={{
          backgroundImage: `url('https://img.pikbest.com/backgrounds/20251006/futuristic-blue-neural-network-background-for-technology-and-ai-design_11920800.jpg!bwr800')`,
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center max-w-6xl px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-white drop-shadow-2xl">
              Aumente seu Faturamento com IA Inteligente
            </h1>
            <p className="text-xl md:text-3xl mb-10 text-white/90 drop-shadow-lg max-w-3xl mx-auto">
              Reduza gastos, automatize processos e ganhe visibilidade online com soluções sob medida.
            </p>
            <Button
              asChild
              size="lg"
              className="text-xl md:text-2xl font-bold shadow-2xl rounded-full px-12 py-8 hover:scale-105 transition-transform"
              style={{ backgroundColor: colors.accent, color: colors.graphite }}
            >
              <a
                href={`https://wa.me/5585984372865?text=${encodeURIComponent("Quero uma consulta gratuita")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicite Consulta Gratuita Agora
              </a>
            </Button>
            <p className="mt-8 text-lg text-white/80">+500 empresas transformadas • 4.9 ★ avaliações</p>
          </motion.div>
        </div>
      </section>

      <ParallaxDivider imageUrl="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80" overlayColor="0F4C75" />

      {/* Problema */}
      <section className="py-20 px-6 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl font-bold text-center mb-12" style={{ color: colors.graphite }}>
            Você Está Perdendo Dinheiro com Esses Problemas?
          </motion.h2>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
            {["Custos Altos e Ineficiências", "Baixa Visibilidade Online", "Faturamento Estagnado"].map((title) => (
              <motion.div key={title} variants={fadeInUp} className="p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow" style={{ backgroundColor: colors.grayLight }}>
                <h3 className="text-2xl font-semibold mb-4" style={{ color: colors.primary }}>{title}</h3>
                <p className="text-gray-600">Processos manuais, perda de leads e estagnação limitam seu crescimento real.</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <ParallaxDivider imageUrl="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80" overlayColor="2EC4B6" />

      {/* Solução */}
      <section className="py-20 px-6 lg:px-16" style={{ backgroundColor: `${colors.teal}0D` }}>
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-4xl font-bold mb-6" style={{ color: colors.graphite }}>
            highsolutionAI: A Solução Completa com IA
          </motion.h2>
          <motion.p variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-xl max-w-3xl mx-auto mb-16 text-gray-700">
            Automatizamos, otimizamos e escalamos seu negócio com inteligência artificial prática e resultados mensuráveis.
          </motion.p>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: "🚀", title: "Aumento de Faturamento", desc: "Estratégias de IA para captar e converter mais clientes." },
              { icon: "💰", title: "Redução de Gastos", desc: "Elimine desperdícios com análise inteligente de dados." },
              { icon: "🤖", title: "Automação Total", desc: "Processos rodando 24/7 sem intervenção humana." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border" style={{ borderColor: `${colors.teal}30`, backgroundColor: colors.white }}>
                <span className="text-5xl mb-6 block">{item.icon}</span>
                <h3 className="text-2xl font-bold mb-4" style={{ color: colors.primary }}>{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ParallaxDivider imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80" overlayColor="1F2937" />

      {/* Benefícios */}
      <section className="py-20 px-6 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-4xl font-bold text-center mb-12" style={{ color: colors.graphite }}>
            Benefícios que Você Sente no Bolso
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { emoji: "📈", title: "Crescimento Acelerado", desc: "Mais leads e vendas qualificadas online." },
              { emoji: "🛡️", title: "Eficiência Máxima", desc: "Reduza custos em até 50% com IA." },
              { emoji: "⏱️", title: "Tempo Livre", desc: "Tarefas repetitivas 100% automatizadas." },
              { emoji: "🌐", title: "Visibilidade Global", desc: "SEO e marketing otimizados por IA." },
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05, y: -8 }} transition={{ type: "spring", stiffness: 300 }}
                className="p-8 rounded-2xl text-center border transition-colors" style={{ borderColor: `${colors.teal}30`, backgroundColor: `${colors.teal}08` }}>
                <span className="text-6xl mb-6 block">{item.emoji}</span>
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.primary }}>{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ParallaxDivider imageUrl="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80" overlayColor="0F4C75" />

      {/* Prova Social */}
      <section className="py-20 px-6 lg:px-16" style={{ backgroundColor: colors.grayLight }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-4xl font-bold text-center mb-12" style={{ color: colors.graphite }}>
            Clientes que Já Transformaram Seus Negócios
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-10">
            <Card className="border-none shadow-lg">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="w-14 h-14">
                  <AvatarImage src="/client1.jpg" alt="João" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>João Silva</CardTitle>
                  <CardDescription>CEO • Empresa X</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="italic">"Dobramos o faturamento em apenas 6 meses com a highsolutionAI!"</p>
                <Badge className="mt-4" style={{ backgroundColor: colors.teal, color: colors.white }}>+112% receita</Badge>
              </CardContent>
            </Card>
            {/* Adicione mais cards se quiser */}
          </div>
        </div>
      </section>

      <ParallaxDivider imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80" overlayColor="2EC4B6" />

      {/* Como Funciona */}
      <section className="py-20 px-6 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-4xl font-bold text-center mb-16" style={{ color: colors.graphite }}>
            Processo Simples em 4 Passos
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-8">
            {["Diagnóstico", "Planejamento", "Implementação", "Resultados Contínuos"].map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.2 }} viewport={{ once: true }}
                className="text-center p-8 rounded-2xl border-2 transition-colors" style={{ borderColor: `${colors.teal}30` }}>
                <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center text-3xl font-bold text-white" style={{ backgroundColor: colors.teal }}>
                  {i + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ color: colors.primary }}>{step}</h3>
                <p className="text-gray-600">Fase dedicada a resultados reais e mensuráveis.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ParallaxDivider imageUrl="https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1600&q=80" overlayColor="1F2937" />

      {/* Cases com botões < > */}
      <section className="py-20 px-6 lg:px-16 relative" style={{ backgroundColor: `${colors.teal}0D` }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-4xl font-bold text-center mb-12" style={{ color: colors.graphite }}>
            Resultados Reais – Cases de Sucesso
          </motion.h2>

          <div className="relative">
            <button
              onClick={scrollLeft}
              disabled={isAtStart}
              className="absolute left-0 md:left-[-60px] top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-xl rounded-full p-5 text-3xl font-bold transition-all hover:scale-110 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ color: colors.primary }}
            >
              ←
            </button>

            <div
              ref={carouselRef}
              className="flex gap-8 overflow-x-auto pb-10 snap-x snap-mandatory scrollbar-hide scroll-smooth"
            >
              {cases.map((c) => (
                <Link key={c.id} href={`/cases/${c.id}`} className="flex-shrink-0 w-80 md:w-96 snap-center">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="bg-white rounded-2xl shadow-xl overflow-hidden border h-full flex flex-col"
                    style={{ borderColor: colors.grayLight }}
                  >
                    <div className="relative h-56 md:h-64">
                      <Image src={c.img} alt={c.title} fill className="object-cover" />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold mb-3" style={{ color: colors.primary }}>
                        {c.title}
                      </h3>
                      <p className="text-gray-600 mt-auto">{c.desc}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            <button
              onClick={scrollRight}
              disabled={isAtEnd}
              className="absolute right-0 md:right-[-60px] top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-xl rounded-full p-5 text-3xl font-bold transition-all hover:scale-110 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ color: colors.primary }}
            >
              →
            </button>
          </div>
        </div>
      </section>

      <ParallaxDivider imageUrl="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80" overlayColor="0F4C75" />

      {/* FAQ */}
      <section className="py-20 px-6 lg:px-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-4xl font-bold text-center mb-12" style={{ color: colors.graphite }}>
            Perguntas Frequentes
          </motion.h2>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Quanto tempo leva para ver os primeiros resultados?</AccordionTrigger>
              <AccordionContent>Normalmente entre 4 e 8 semanas para as primeiras implementações e ganhos visíveis. Depois disso, os resultados tendem a crescer de forma contínua e cumulativa conforme ajustamos e escalamos as automações.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>Preciso ter conhecimento técnico para usar as soluções de vocês?</AccordionTrigger>
              <AccordionContent>Não. Nossas soluções são projetadas para serem simples de usar no dia a dia. A equipe da highsolutionAI cuida de toda a configuração, integração e manutenção técnica.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Vocês trabalham com empresas de qualquer tamanho?</AccordionTrigger>
              <AccordionContent>Sim. Atendemos desde pequenas empresas e startups até médias e grandes corporações. As soluções são 100% personalizadas.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>É possível integrar com os sistemas que já usamos hoje?</AccordionTrigger>
              <AccordionContent>Sim, na grande maioria dos casos. Integrações via API com ERP, CRM (HubSpot, RD Station, Salesforce), e-commerce (VTEX, Shopify, etc.) e mais.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>Vocês oferecem garantia de resultados?</AccordionTrigger>
              <AccordionContent>Garantia de satisfação total nos primeiros 30 dias. Se não estiver satisfeito com o andamento inicial, devolvemos o valor integralmente.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>Como é feita a manutenção depois da implementação?</AccordionTrigger>
              <AccordionContent>Monitoramento contínuo, ajustes mensais, relatórios e aprendizado automático da IA.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger>Os dados da minha empresa ficam seguros?</AccordionTrigger>
              <AccordionContent>Sim. Total conformidade com LGPD, criptografia, acesso restrito e contratos de confidencialidade.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8">
              <AccordionTrigger>Quanto custa implementar IA na minha empresa?</AccordionTrigger>
              <AccordionContent>O investimento varia conforme o escopo. Começamos com análise gratuita e proposta com ROI projetado. Muitos recuperam em 3–6 meses.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9">
              <AccordionTrigger>Como a LGPD é respeitada nas soluções de vocês?</AccordionTrigger>
              <AccordionContent>Mapeamento de dados, minimização, anonimização, RIPD quando necessário e dados nunca usados para treinar modelos de terceiros sem consentimento.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-10">
              <AccordionTrigger>A IA pode substituir minha equipe?</AccordionTrigger>
              <AccordionContent>Não. Automatiza tarefas repetitivas para sua equipe focar em estratégia e relacionamento. Aumenta produtividade em 40–70%.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-11">
              <AccordionTrigger>Quais são os principais riscos ao adotar IA e como vocês mitigam?</AccordionTrigger>
              <AccordionContent>Mitigamos vieses, imprecisões e vazamentos com auditorias, validação humana e governança ética desde o início.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-12">
              <AccordionTrigger>Posso começar pequeno e depois escalar?</AccordionTrigger>
              <AccordionContent>Sim! Recomendamos piloto em área de alto impacto e escalonamento gradual após validação.</AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-13">
              <AccordionTrigger>Vocês oferecem treinamento para minha equipe?</AccordionTrigger>
              <AccordionContent>Sim. Incluímos treinamento, handover e suporte contínuo.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Final */}
      <section id="cta" className="py-24 px-6 lg:px-16 text-center" style={{ backgroundColor: colors.primary, color: colors.white }}>
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Pronto para Multiplicar Seus Resultados?</h2>
          <p className="text-xl mb-10 opacity-90">Agende agora uma análise gratuita e veja o potencial da sua empresa com IA.</p>

          <Button
            asChild
            size="lg"
            className="w-full max-w-md mx-auto font-bold text-xl py-8 rounded-full shadow-xl transition-all hover:scale-105"
            style={{ backgroundColor: colors.accent, color: colors.graphite }}
          >
            <a
              href={`https://wa.me/5585984372865?text=${encodeURIComponent("Quero uma consulta gratuita")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero uma Consulta Gratuita Agora
            </a>
          </Button>

          <p className="mt-8 text-sm opacity-80">Vagas limitadas • Garantia total de 30 dias • Você será redirecionado para o WhatsApp</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-16" style={{ backgroundColor: colors.graphite, color: colors.white }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="text-2xl font-bold">highsolutionAI</p>
            <p className="mt-2 opacity-80">&copy; {new Date().getFullYear()} • Fortaleza, CE</p>
          </div>
          <div className="flex gap-8">
            <Link href="#cta" className="hover:text-teal transition-colors" style={{ color: colors.teal }}>Contato</Link>
            <Link href="/privacidade" className="hover:text-teal transition-colors" style={{ color: colors.teal }}>Privacidade</Link>
            <Link href="/termos" className="hover:text-teal transition-colors" style={{ color: colors.teal }}>Termos</Link>
          </div>
          <div className="flex gap-6">
            <a href="https://wa.me/5585984372865" className="hover:text-teal transition-colors" style={{ color: colors.teal }}>WhatsApp</a>
            <a href="https://instagram.com/highsolutionai" className="hover:text-teal transition-colors" style={{ color: colors.teal }}>Instagram</a>
            <a href="https://linkedin.com/company/highsolutionai" className="hover:text-teal transition-colors" style={{ color: colors.teal }}>LinkedIn</a>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .parallax-hero, .parallax-divider > div:first-child {
          background-attachment: fixed;
        }
        @media (max-width: 768px) {
          .parallax-hero, .parallax-divider > div:first-child {
            background-attachment: scroll;
            background-position: center 30%;
          }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}