import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronDown, Lock, Play, ShieldCheck, Star, TrendingUp, Users, Zap, ArrowRight, Target, Award, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

const CHECKOUT_LINK = "https://pay.kiwify.com.br/4PvFO5i?afid=reewC87B";

function CTAButton({ text, className = "" }: { text: string, className?: string }) {
  return (
    <motion.a
      href={CHECKOUT_LINK}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-extrabold text-lg md:text-xl py-5 px-10 rounded-full shadow-[0_0_40px_rgba(234,179,8,0.4)] transition-all uppercase tracking-wide w-full md:w-auto ${className}`}
    >
      {text}
      <ArrowRight className="w-6 h-6" />
    </motion.a>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-zinc-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-lg font-semibold text-zinc-100">{question}</span>
        <ChevronDown className={`w-6 h-6 text-yellow-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-zinc-400 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-yellow-500/30">
      {/* Top Banner */}
      <div className="bg-yellow-500 text-black py-2 text-center text-sm font-bold uppercase tracking-wider px-4">
        ⚠️ Atenção: Vagas limitadas com desconto especial liberadas hoje!
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(234,179,8,0.15),transparent_50%)]"></div>
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Descubra o Caminho Exato Para <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Destravar Sua Vida Financeira</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-3xl mx-auto leading-relaxed">
              O método passo a passo que está ajudando pessoas comuns a saírem da estagnação e construírem a verdadeira prosperidade, mesmo começando do zero.
            </p>

            {/* Prosperity Image */}
            <div className="relative max-w-4xl mx-auto aspect-video bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl mb-12 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=1920&auto=format&fit=crop" 
                alt="Representação de Prosperidade e Crescimento Financeiro" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60"></div>
            </div>

            <CTAButton text="QUERO ACESSAR O MAPA AGORA" />
            
            <div className="mt-6 flex items-center justify-center gap-2 text-zinc-500 text-sm">
              <Lock className="w-4 h-4" />
              <span>Pagamento 100% Seguro e Acesso Imediato</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-zinc-900 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Você se identifica com alguma dessas situações?</h2>
            <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Trabalha muito, mas o dinheiro nunca sobra no final do mês.",
              "Sente que está sempre 'apagando incêndios' financeiros.",
              "Tem medo de olhar a fatura do cartão de crédito.",
              "Não consegue guardar dinheiro para realizar seus sonhos.",
              "Sente que está estagnado enquanto outras pessoas prosperam.",
              "Não sabe por onde começar para mudar sua realidade."
            ].map((text, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-zinc-950 p-6 rounded-2xl border border-zinc-800"
              >
                <div className="mt-1 bg-red-500/10 p-2 rounded-full">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
                <p className="text-lg text-zinc-300">{text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-2xl font-medium text-zinc-300 mb-8">
              Se você respondeu <span className="text-yellow-500 font-bold">SIM</span> para alguma dessas perguntas, a culpa não é sua. Você foi programado para a escassez. Mas isso muda hoje.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Apresentando o <span className="text-yellow-500">Mapa da Prosperidade</span></h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Não é apenas um curso. É um sistema completo de reprogramação mental e estratégias práticas para atrair e multiplicar riqueza.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8 text-yellow-500" />,
                title: "Reprogramação Mental",
                desc: "Destrave crenças limitantes sobre o dinheiro que estão bloqueando seu sucesso financeiro há anos."
              },
              {
                icon: <Target className="w-8 h-8 text-yellow-500" />,
                title: "Gestão Inteligente",
                desc: "Aprenda a administrar o que você ganha hoje para que sobre dinheiro todos os meses, sem cortar o que você ama."
              },
              {
                icon: <TrendingUp className="w-8 h-8 text-yellow-500" />,
                title: "Multiplicação de Riqueza",
                desc: "Descubra como fazer o dinheiro trabalhar para você através de estratégias simples e seguras."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-yellow-500/50 transition-colors"
              >
                <div className="bg-zinc-950 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-zinc-800">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <CTAButton text="QUERO MUDAR MINHA REALIDADE" />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-zinc-900 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Quem aplicou o Mapa, <span className="text-yellow-500">transformou a vida</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Ricardo S.",
                role: "Empresário",
                text: "Eu estava atolado em dívidas e não via saída. O Mapa da Prosperidade mudou minha forma de ver o dinheiro. Em 4 meses quitei tudo e hoje invisto todos os meses."
              },
              {
                name: "Ana Paula M.",
                role: "Professora",
                text: "Sempre achei que ganhar pouco era meu destino. Destravar minha mente foi o divisor de águas. Consegui uma nova fonte de renda e finalmente comprei meu carro."
              },
              {
                name: "Carlos E.",
                role: "Autônomo",
                text: "O módulo de gestão inteligente pagou o investimento no primeiro dia. Eu perdia muito dinheiro por desorganização. Recomendo para todo mundo!"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-500" fill="currentColor" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-8 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center font-bold text-xl text-yellow-500">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-zinc-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.1),transparent_70%)]"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-zinc-900 border border-yellow-500/30 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(234,179,8,0.1)]">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Tudo que você vai receber hoje:</h2>
            </div>

            <div className="space-y-4 mb-10">
              {[
                "Acesso completo ao Mapa da Prosperidade",
                "Módulo Bônus: Destravando a Mente Milionária",
                "Módulo Bônus: Planilha de Gestão Automática",
                "Acesso à Comunidade Exclusiva de Alunos",
                "Suporte Premium para tirar dúvidas",
                "Acesso vitalício com todas as atualizações"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-zinc-950/50 p-4 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>

            <div className="text-center border-t border-zinc-800 pt-10">
              <p className="text-zinc-400 text-lg mb-2">Valor total de tudo isso: <span className="line-through">R$ 997,00</span></p>
              <p className="text-xl mb-4">Mas apenas hoje, você leva tudo por:</p>
              <div className="text-5xl md:text-7xl font-extrabold text-yellow-500 mb-8">
                <span className="text-2xl md:text-4xl align-top">12x de</span> R$ 9,74
              </div>
              <p className="text-zinc-400 mb-8">ou R$ 97,00 à vista</p>
              
              <CTAButton text="SIM! QUERO GARANTIR MINHA VAGA" className="w-full md:w-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 bg-zinc-900 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="w-32 h-32 md:w-48 md:h-48 flex-shrink-0 bg-yellow-500/10 rounded-full flex items-center justify-center border-2 border-yellow-500">
            <ShieldCheck className="w-16 h-16 md:w-24 md:h-24 text-yellow-500" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Risco Absolutamente Zero</h2>
            <p className="text-lg text-zinc-400 leading-relaxed mb-6">
              Você tem <strong className="text-white">7 dias de garantia incondicional</strong>. Entre, acesse todo o material do Mapa da Prosperidade, assista às aulas. Se por qualquer motivo você achar que não é para você, basta enviar um único email e devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia.
            </p>
            <p className="font-bold text-yellow-500">O risco está todo nas minhas costas.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Perguntas Frequentes</h2>
          </div>

          <div className="border-t border-zinc-800">
            <FAQItem 
              question="Como vou receber o acesso?" 
              answer="Assim que o pagamento for confirmado, você receberá um email com seu login e senha para acessar nossa área de membros exclusiva imediatamente. Pagamentos via PIX ou Cartão liberam o acesso na mesma hora."
            />
            <FAQItem 
              question="E se eu não tiver muito tempo para estudar?" 
              answer="O Mapa foi desenhado para pessoas ocupadas. As aulas são diretas ao ponto, sem enrolação. Com apenas 15 a 20 minutos por dia você consegue aplicar o método e ver resultados."
            />
            <FAQItem 
              question="Serve para quem está com o nome sujo ou muitas dívidas?" 
              answer="Com certeza! O primeiro passo do Mapa é exatamente para estancar as perdas, organizar a bagunça e criar um plano de ação claro para sair das dívidas o mais rápido possível."
            />
            <FAQItem 
              question="É seguro colocar meus dados no cartão?" 
              answer="100% seguro. O pagamento é processado pela Kiwify, uma das maiores e mais seguras plataformas de pagamentos digitais do Brasil. Seus dados são criptografados e ninguém tem acesso a eles."
            />
            <FAQItem 
              question="Por quanto tempo terei acesso?" 
              answer="Nesta oferta especial, o seu acesso é VITALÍCIO. Você poderá assistir às aulas quantas vezes quiser, no seu próprio ritmo, e terá acesso a todas as futuras atualizações do material sem pagar nada a mais por isso."
            />
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-8">Ainda tem dúvidas? A hora de agir é agora.</h3>
            <CTAButton text="QUERO ACESSAR O MAPA DA PROSPERIDADE" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-12 px-4 border-t border-zinc-900 text-center text-zinc-500 text-sm">
        <div className="max-w-4xl mx-auto">
          <p className="mb-4">
            Este site não faz parte do site do Facebook ou do Facebook Inc. Além disso, este site não é endossado pelo Facebook de nenhuma maneira. FACEBOOK é uma marca comercial independente da FACEBOOK, Inc.
          </p>
          <p className="mb-4">
            Os resultados podem variar de pessoa para pessoa. O Mapa da Prosperidade fornece conhecimento e ferramentas, mas o sucesso depende da aplicação prática de cada indivíduo.
          </p>
          <div className="flex justify-center gap-6 mt-8">
            <a href="#" className="hover:text-zinc-300 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Políticas de Privacidade</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Contato</a>
          </div>
          <p className="mt-8">
            © {new Date().getFullYear()} Mapa da Prosperidade. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
