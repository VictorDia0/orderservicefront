/* eslint-disable @next/next/no-img-element */
"use client";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  TrendingUp,
  Headphones,
  Star,
  ArrowRight,
  CheckCircle,
  Users,
  Shield,
  BarChart,
  Bell,
  FileText,
  Smartphone,
  Globe,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const features = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Criação Intuitiva",
      description: "Interface simples para criação rápida de ordens de serviço",
    },
    {
      icon: <Bell className="h-8 w-8" />,
      title: "Notificações",
      description: "Alertas automáticos para clientes e colaboradores",
    },
    {
      icon: <BarChart className="h-8 w-8" />,
      title: "Relatórios",
      description: "Análises detalhadas e métricas de desempenho",
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile First",
      description: "Totalmente responsivo para qualquer dispositivo",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Segurança",
      description: "Dados protegidos com criptografia de última geração",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Cloud",
      description: "Acesso de qualquer lugar, a qualquer hora",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/20">
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-sky-600 z-50 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold bg-linear-to-r from-sky-600 to-blue-800 bg-clip-text text-transparent">
              MapOS
            </span>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            <a
              href="#features"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-sm uppercase tracking-wider"
            >
              Funcionalidades
            </a>
            <a
              href="#testimonials"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-sm uppercase tracking-wider"
            >
              Depoimentos
            </a>
            <a
              href="#pricing"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-sm uppercase tracking-wider"
            >
              Planos
            </a>
            <a
              href="#question"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-sm uppercase tracking-wider"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-sky-600 transition-colors font-medium text-sm uppercase tracking-wider"
            >
              Contato
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              className="bg-linear-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-500 text-white hover:text-white
              font-medium shadow-lg hover:shadow-xl transition-all"
              asChild
            >
              <Link href="/auth/login">
                <span className="flex items-center">
                  ENTRAR
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="pt-40 pb-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-çinear-to-br from-sky-50 via-white to-blue-50 -z-10" />
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                <span className="block text-gray-900">Gestão de Ordens</span>
                <span className="block bg-linear-to-r from-sky-600 to-blue-800 bg-clip-text text-transparent">
                  de Serviço Inteligente
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Automatize processos, aumente a produtividade e melhore a experiência do cliente
                com nossa solução completa e intuitiva para gestão de serviços.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <Button
                  size="lg"
                  className="h-14 px-10 text-lg bg-linear-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white shadow-xl hover:shadow-2xl transition-all"
                  asChild
                >
                  <Link href="/auth/register" className="flex items-center">
                    Teste Gratuitamente
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-10 text-lg border-2 "
                  asChild
                >
                  <a href="#features" className="flex items-center">
                    Ver Funcionalidades
                  </a>
                </Button>
              </div>

              <div className="mt-16 grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-sky-700">99%</div>
                  <div className="text-sm text-gray-600 mt-1">Satisfação</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-sky-700">1K+</div>
                  <div className="text-sm text-gray-600 mt-1">Clientes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-sky-700">24/7</div>
                  <div className="text-sm text-gray-600 mt-1">Suporte</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2070"
                  alt="Dashboard MapOS"
                  className="w-full h-125 object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
              </div>

              <div className="absolute -top-6 -right-6 w-56 h-56 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" />
              <div className="absolute -bottom-6 -left-6 w-56 h-56 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse delay-1000" />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-900">Tudo o que você precisa</span>
              <span className="block text-sky-600">em um só lugar</span>
            </h2>
            <p className="text-xl text-gray-600">
              Recursos pensados para otimizar cada etapa da gestão de serviços
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl border border-gray-100 hover:border-sky-200 hover:shadow-2xl hover:shadow-sky-100 transition-all duration-300 bg-white"
              >
                <div className="absolute inset-0 bg-linear-to-br from-white to-sky-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="inline-flex p-3 rounded-xl bg-linear-to-br from-sky-100 to-blue-100 text-sky-600 mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-linear-to-b from-white to-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="block text-sky-600">Por que escolher o MapOS?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
            {[
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Segurança de Dados",
                description: "Proteção avançada com criptografia SSL e backups automáticos. Seus dados sempre protegidos.",
                features: ["Backup automático", "Criptografia SSL", "Conformidade LGPD"]
              },
              {
                icon: <TrendingUp className="h-8 w-8" />,
                title: "Aumento de Produtividade",
                description: "Automatize processos manuais e ganhe até 40% mais eficiência na gestão.",
                features: ["Automação inteligente", "Relatórios em tempo real", "Integrações"]
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Experiência do Cliente",
                description: "Comunique-se melhor e aumente a satisfação dos seus clientes.",
                features: ["Portal do cliente", "Notificações automáticas", "Avaliações"]
              },
              {
                icon: <Headphones className="h-8 w-8" />,
                title: "Suporte Especializado",
                description: "Equipe técnica disponível para ajudar no que você precisar.",
                features: ["Suporte 24/7", "Treinamentos", "Documentação completa"]
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="inline-flex p-4 rounded-xl bg-linear-to-br from-sky-50 to-blue-50 text-sky-600 mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {benefit.description}
                </p>
                <ul className="space-y-3">
                  {benefit.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section id="testimonials" className="py-24 bg-linear-to-br from-sky-50 to-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-900">Confiança de</span>
              <span className="block text-sky-600">milhares de clientes</span>
            </h2>
            <p className="text-xl text-gray-600">
              Empresas que transformaram sua gestão com nossa solução
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                role: "CEO - Tech Solutions",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
                testimonial: "A produtividade da nossa equipe aumentou 40% após implementar o MapOS.",
                rating: 5
              },
              {
                name: "João Santos",
                role: "Diretor - Inovare Inc",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
                testimonial: "A plataforma é extremamente intuitiva e o suporte é excepcional.",
                rating: 5
              },
              {
                name: "Ana Costa",
                role: "Gerente - Digital Pro",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
                testimonial: "Economizamos horas de trabalho manual todos os dias com a automação.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.role}
                    </p>
                  </div>
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                </div>
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 italic relative">
                  <span className="absolute -top-4 -left-2 text-3xl text-sky-200"></span>
                  {testimonial.testimonial}
                  <span className="absolute -bottom-4 -right-2 text-3xl text-sky-200"></span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 bg-linear-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-900">Escolha o plano</span>
              <span className="block text-transparent bg-clip-text bg-linear-to-r from-sky-600 to-blue-600">
                ideal para o seu negócio
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Comece gratuitamente e evolua conforme sua empresa cresce
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Start",
                tagline: "Para conhecer a plataforma",
                price: "0",
                period: "/mês",
                description: "Ideal para testar e conhecer todas as funcionalidades",
                features: [
                  { text: "1 usuário", included: true },
                  { text: "Até 10 ordens/mês", included: true },
                  { text: "Suporte por e-mail", included: true },
                  { text: "7 dias de histórico", included: true },
                  { text: "Relatórios básicos", included: true },
                  { text: "Integrações básicas", included: false },
                  { text: "Customização", included: false },
                  { text: "Suporte prioritário", included: false },
                ],
                featured: false,
                popular: false,
                linear: "from-gray-50 to-white",
                buttonVariant: "outline" as const,
              },
              {
                name: "Basic",
                tagline: "Para profissionais autônomos",
                price: "9",
                period: ".99/mês",
                description: "Perfeito para quem está começando a escalar",
                features: [
                  { text: "Até 3 usuários", included: true },
                  { text: "Até 100 ordens/mês", included: true },
                  { text: "Suporte por e-mail", included: true },
                  { text: "30 dias de histórico", included: true },
                  { text: "Relatórios detalhados", included: true },
                  { text: "Integrações API", included: true },
                  { text: "Customização básica", included: false },
                  { text: "Suporte prioritário", included: false },
                ],
                featured: false,
                popular: false,
                linear: "from-white to-sky-50",
                border: "border-sky-100",
                buttonVariant: "default" as const,
              },
              {
                name: "Medium",
                tagline: "Para pequenas empresas",
                price: "29",
                period: ".99/mês",
                description: "Mais recursos para empresas em crescimento",
                features: [
                  { text: "Até 10 usuários", included: true },
                  { text: "Até 1.000 ordens/mês", included: true },
                  { text: "Suporte prioritário", included: true },
                  { text: "Histórico ilimitado", included: true },
                  { text: "Relatórios avançados", included: true },
                  { text: "API completo", included: true },
                  { text: "Customização avançada", included: true },
                  { text: "Backup diário", included: true },
                ],
                featured: true,
                popular: true,
                linear: "from-sky-50 to-white",
                buttonVariant: "default" as const,
              },
              {
                name: "Pro",
                tagline: "Para grandes empresas",
                price: "59",
                period: ".99/mês",
                description: "Solução completa para empresas estabelecidas",
                features: [
                  { text: "Usuários ilimitados", included: true },
                  { text: "Ordens ilimitadas", included: true },
                  { text: "Suporte 24/7", included: true },
                  { text: "Histórico ilimitado", included: true },
                  { text: "Analytics avançado", included: true },
                  { text: "API premium", included: true },
                  { text: "Personalização total", included: true },
                  { text: "Treinamento dedicado", included: true },
                ],
                featured: true,
                popular: false,
                linear: "from-blue-50 to-white",
                border: "border-blue-100",
                buttonVariant: "default" as const,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl ${plan.linear} ${plan.border} border transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-linear-to-r from-sky-600 to-blue-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                      MAIS POPULAR
                    </span>
                  </div>
                )}

                <div className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-600 font-medium mb-4">
                      {plan.tagline}
                    </p>
                    <div className="flex items-baseline justify-center mb-2">
                      <span className="text-4xl md:text-5xl font-bold text-gray-900">
                        R$ {plan.price}
                      </span>
                      <span className="text-lg text-gray-600 ml-1">{plan.period}</span>
                    </div>
                    <p className="text-sm text-gray-500">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        {feature.included ? (
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 shrink-0" />
                        ) : (
                          <svg className="h-5 w-5 text-gray-300 mt-0.5 mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                        <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${plan.popular
                      ? 'bg-linear-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl'
                      : plan.buttonVariant === 'outline'
                        ? 'border-2 border-none text-white'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    size="lg"
                    asChild
                  >
                    <Link
                      href="/auth/register"
                    >
                      {plan.name === "Start"
                        ? "Começar Gratuitamente"
                        : "Escolher Plano"}
                    </Link>
                  </Button>
                </div>

                <div className="border-t border-gray-100 px-8 py-4 bg-white/50 rounded-b-2xl">
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span>Teste gratuito de 14 dias</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="question" className="py-24 bg-linear-to-b from-white to-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-900">Perguntas</span>
              <span className="block text-sky-600">Frequentes</span>
            </h2>
            <p className="text-xl text-gray-600">
              Tudo o que você precisa saber sobre nossa plataforma
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "Como funciona o período de teste gratuito?",
                answer: "Oferecemos 14 dias gratuitos com acesso completo a todas as funcionalidades do plano Professional. Não é necessário cartão de crédito para iniciar."
              },
              {
                question: "Meus dados estão seguros na plataforma?",
                answer: "Sim! Utilizamos criptografia SSL de 256 bits, backups automáticos diários e estamos em conformidade com a LGPD. Seus dados são protegidos com o mais alto padrão de segurança."
              },
              {
                question: "Posso migrar meus dados de outro sistema?",
                answer: "Sim, nossa equipe oferece suporte completo para migração de dados. Trabalhamos com os principais formatos de exportação e garantimos uma transição segura e sem perda de dados."
              },
              {
                question: "A plataforma funciona em dispositivos móveis?",
                answer: "Sim! Nossa plataforma é 100% responsiva e funciona perfeitamente em smartphones e tablets. Também oferecemos aplicativo nativo para iOS e Android."
              },
              {
                question: "Como funciona o suporte técnico?",
                answer: "Oferecemos suporte por chat, email e telefone. No plano Professional e acima, o suporte é prioritário. Temos também uma base de conhecimento completa e tutoriais em vídeo."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <Accordion type="single" collapsible>
                  <AccordionItem value={`item-${index}`} className="border-0">
                    <AccordionTrigger className="text-lg font-semibold px-8 py-6 hover:no-underline hover:bg-gray-50 rounded-2xl">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-8 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-linear-to-r from-sky-600 to-blue-800">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pronto para transformar sua gestão?
          </h2>
          <p className="text-xl text-sky-100 mb-10 max-w-2xl mx-auto">
            Junte-se a milhares de empresas que já otimizaram seus processos com o MapOS
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="h-14 px-10 text-lg bg-white text-sky-700 hover:bg-gray-100 font-bold shadow-2xl"
              asChild
            >
              <Link href="/auth/register">
                Começar Agora
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-lg bg-white text-sky-700 hover:bg-gray-100 hover:text-sky-700 font-bold shadow-2xl"
              asChild
            >
              <a href="#contact">
                Falar com Especialista
              </a>
            </Button>
          </div>
          <p className="text-sky-200 mt-8 text-sm">
            Sem compromisso • Sem cartão de crédito • Cancelamento a qualquer momento
          </p>
        </div>
      </section>


      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-gray-900">Fale</span>
                <span className="block text-sky-600">conosco</span>
              </h2>
              <p className="text-xl text-gray-600 mb-10">
                Tem alguma dúvida? Nossa equipe está pronta para ajudar você.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-sky-100 rounded-xl">
                    <Mail className="h-6 w-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email</h4>
                    <p className="text-gray-600">contato@mapos.com.br</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-sky-100 rounded-xl">
                    <Phone className="h-6 w-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Telefone</h4>
                    <p className="text-gray-600">(33) 99999-9999</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-sky-100 rounded-xl">
                    <MapPin className="h-6 w-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Endereço</h4>
                    <p className="text-gray-600">Av. Paulista, 1000 - Minas Gerais, MG</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">
                Envie sua mensagem
              </h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition resize-none"
                    placeholder="Como podemos ajudar?"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full py-3 bg-linear-to-r from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800 text-white font-medium"
                >
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}