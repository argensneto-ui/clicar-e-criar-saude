'use client';

import { useState } from 'react';
import {
  Activity, ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, Check,
  ChevronDown, Cloud, Code2, Headset, HeartPulse, Laptop, LockKeyhole,
  Menu, MessageCircle, MonitorCog, Network, ShieldCheck, Smartphone,
  Sparkles, Stethoscope, X
} from 'lucide-react';

const WHATSAPP_NUMBER = '5521991890472'; // Configure com DDI + DDD + número, somente dígitos. Ex.: 5521999999999

const services = [
  { icon: MonitorCog, title: 'Suporte e infraestrutura de TI', text: 'Computadores, redes, impressoras, manutenção preventiva e suporte remoto ou presencial.' },
  { icon: CalendarCheck, title: 'Sistemas e gestão clínica', text: 'Apoio na implantação e utilização de ferramentas para agenda, recepção e gestão.' },
  { icon: Sparkles, title: 'Automação e inteligência artificial', text: 'Automatize tarefas administrativas, lembretes e etapas do atendimento.' },
  { icon: ShieldCheck, title: 'Segurança e proteção de dados', text: 'Boas práticas de acesso, backup, proteção de dispositivos e orientação em LGPD.' },
  { icon: Code2, title: 'Sites e presença digital', text: 'Sites profissionais, páginas de especialidades e presença local no Google.' },
  { icon: Cloud, title: 'Nuvem e continuidade', text: 'Organização de arquivos, armazenamento e estratégias de continuidade operacional.' },
];

const steps = [
  ['01', 'Entendemos sua rotina', 'Conhecemos a estrutura, os desafios e as prioridades do consultório.'],
  ['02', 'Desenhamos a solução', 'Indicamos um plano de tecnologia compatível com a realidade da operação.'],
  ['03', 'Implantamos e acompanhamos', 'Organizamos as ferramentas e mantemos o suporte de acordo com o escopo contratado.'],
];

function whatsappLink(message: string) {
  if (!WHATSAPP_NUMBER) return '';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', clinic: '', city: '', need: 'Suporte e infraestrutura de TI' });
  const [notice, setNotice] = useState('');

  function submitLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = `Olá! Quero conversar sobre soluções de TI para minha clínica/consultório.\n\nNome: ${form.name}\nClínica/consultório: ${form.clinic || 'Não informado'}\nCidade: ${form.city || 'Não informada'}\nPrincipal necessidade: ${form.need}`;
    const url = whatsappLink(message);
    if (!url) {
      setNotice('O formulário está pronto. Para ativar o envio, configure o número oficial de WhatsApp no arquivo app/page.tsx.');
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    setNotice('Sua mensagem foi preparada no WhatsApp. Basta enviar para concluir o contato.');
  }

  return (
    <main>
      <div className="topline"><div className="container topline-inner"><span><Activity size={14}/> Tecnologia, gestão e inovação para a saúde</span><span className="topline-right">Atendimento em Niterói e região · Consulte disponibilidade</span></div></div>
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio" aria-label="Clicar e Criar Saúde, início">
            <span className="brand-mark"><HeartPulse size={27}/></span>
            <span className="brand-name"><strong>Clicar e Criar</strong><b>SAÚDE</b></span>
          </a>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X/> : <Menu/>}</button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#solucoes" onClick={() => setMenuOpen(false)}>Soluções</a>
            <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
            <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
            <a className="nav-cta" href="#contato" onClick={() => setMenuOpen(false)}>Solicitar avaliação <ArrowUpRight size={16}/></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> TECNOLOGIA ESPECIALIZADA EM SAÚDE</div>
            <h1>Sua clínica merece uma tecnologia <em>à altura.</em></h1>
            <p className="hero-lead">Seu consultório cuida de pessoas. A gente cuida da tecnologia que faz tudo funcionar.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contato">Quero melhorar minha clínica <ArrowRight size={18}/></a><a className="text-link" href="#solucoes">Conheça as soluções <ArrowUpRight size={16}/></a></div>
            <div className="hero-proof"><span><Check size={15}/> Atendimento próximo</span><span><Check size={15}/> Soluções sob medida</span><span><Check size={15}/> Suporte contínuo</span></div>
          </div>
          <div className="hero-visual" aria-label="Ilustração de painel de gestão tecnológica para clínicas">
            <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
            <div className="visual-card main-dashboard">
              <div className="dash-top"><div><span className="mini-label">PAINEL DE OPERAÇÃO</span><strong>Visão da clínica</strong></div><span className="live-pill"><i/> organizado</span></div>
              <div className="dash-metrics"><div className="metric"><span>Agenda</span><strong><CalendarCheck size={18}/> Integrada</strong><small>Rotina mais fluida</small></div><div className="metric"><span>Proteção</span><strong><ShieldCheck size={18}/> Monitorada</strong><small>Dados mais seguros</small></div></div>
              <div className="dash-line"><span>TECNOLOGIA EM HARMONIA COM SUA ROTINA</span><div className="line-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
              <div className="dash-footer"><span><span className="status-dot"/> Infraestrutura</span><span><span className="status-dot blue"/> Gestão</span><span><span className="status-dot gold"/> Suporte</span></div>
            </div>
            <div className="float-chip chip-top"><span className="chip-icon"><Laptop size={19}/></span><span><b>Suporte de TI</b><small>Mais tranquilidade</small></span></div>
            <div className="float-chip chip-bottom"><span className="chip-icon teal"><LockKeyhole size={19}/></span><span><b>Segurança digital</b><small>Cuidado com os dados</small></span></div>
            <div className="visual-cross"><HeartPulse size={26}/></div>
          </div>
        </div>
        <div className="hero-bottom"><div className="container hero-bottom-inner"><span>INFRAESTRUTURA</span><i/><span>GESTÃO</span><i/><span>AUTOMAÇÃO</span><i/><span>SEGURANÇA</span><i/><span>PRESENÇA DIGITAL</span></div></div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><div className="trust-icon"><BadgeCheck size={23}/></div><p><strong>Tecnologia sem complicação.</strong> Uma parceria para sua clínica funcionar melhor todos os dias.</p><span className="trust-side">CUIDAMOS DA TECNOLOGIA<br/><b>PARA VOCÊ CUIDAR DE PESSOAS.</b></span></div></section>

      <section className="section services-section" id="solucoes">
        <div className="container"><div className="section-heading"><div><div className="eyebrow">SOLUÇÕES INTEGRADAS</div><h2>Tudo conectado.<br/><em>Mais tempo para cuidar.</em></h2></div><p>Da estrutura de informática à automação de processos, ajudamos sua clínica a usar a tecnologia com mais organização, segurança e eficiência.</p></div>
          <div className="service-grid">{services.map((service, index) => { const Icon = service.icon; return <article className="service-card" key={service.title}><div className="service-icon"><Icon size={23}/></div><span className="service-number">0{index + 1}</span><h3>{service.title}</h3><p>{service.text}</p><a href="#contato" aria-label={`Conversar sobre ${service.title}`}>Conversar sobre esta solução <ArrowUpRight size={15}/></a></article>; })}</div>
        </div>
      </section>

      <section className="feature-band"><div className="container feature-grid"><div className="feature-art"><div className="feature-ring ring-one"/><div className="feature-ring ring-two"/><div className="feature-icon"><Stethoscope size={58}/></div><span className="feature-tag tag-a"><Network size={16}/> Rede conectada</span><span className="feature-tag tag-b"><Cloud size={16}/> Nuvem e backup</span></div><div className="feature-copy"><div className="eyebrow light">TECNOLOGIA QUE ACOMPANHA SEU CRESCIMENTO</div><h2>Não é só suporte.<br/><em>É parceria tecnológica.</em></h2><p>Você não precisa descobrir sozinho qual equipamento comprar, como organizar a rede ou qual ferramenta adotar. Ajudamos a entender suas necessidades e planejar os próximos passos.</p><a className="button button-light" href="#contato">Vamos conversar <ArrowRight size={17}/></a></div></div></section>

      <section className="section process-section" id="como-funciona"><div className="container"><div className="center-heading"><div className="eyebrow">SIMPLES E TRANSPARENTE</div><h2>Da necessidade à solução.</h2><p>Um caminho claro, pensado para a realidade da sua operação.</p></div><div className="steps-grid">{steps.map(([number, title, text]) => <article className="step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="about-section" id="sobre"><div className="container about-grid"><div><div className="eyebrow">EXPERIÊNCIA EM TECNOLOGIA</div><h2>Conhecimento técnico.<br/><em>Olhar para pessoas.</em></h2></div><div className="about-text"><p>A Clicar e Criar leva sua experiência em tecnologia, sistemas e educação para um novo desafio: apoiar clínicas e consultórios na organização de sua estrutura digital.</p><p>Nosso compromisso é traduzir tecnologia em soluções úteis, compreensíveis e alinhadas à rotina de cada negócio.</p><div className="about-signature"><span className="signature-mark"><HeartPulse size={22}/></span><span><b>Clicar e Criar Saúde</b><small>Tecnologia · Gestão · Inovação</small></span></div></div></div></section>

      <section className="contact-section" id="contato"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow light">VAMOS CONVERSAR?</div><h2>Conte o que sua clínica precisa. <em>A gente ajuda a encontrar o caminho.</em></h2><p>Preencha os dados e prepare uma mensagem para nossa equipe pelo WhatsApp.</p><div className="contact-points"><span><MessageCircle size={18}/> Conversa inicial sem compromisso</span><span><Headset size={18}/> Atendimento próximo e objetivo</span><span><Smartphone size={18}/> Contato simples e direto</span></div></div>
          <form className="lead-form" onSubmit={submitLead}><div className="form-heading"><span>PRIMEIRO CONTATO</span><h3>Solicite uma avaliação</h3><p>Vamos entender sua necessidade.</p></div><label>Seu nome<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Como podemos chamar você?"/></label><label>Clínica ou consultório <small>(opcional)</small><input value={form.clinic} onChange={e => setForm({...form, clinic: e.target.value})} placeholder="Nome do estabelecimento"/></label><label>Cidade <small>(opcional)</small><input value={form.city} onChange={e => setForm({...form, city: e.target.value})} placeholder="Ex.: Niterói - RJ"/></label><label>O que você procura?<span className="select-wrap"><select value={form.need} onChange={e => setForm({...form, need: e.target.value})}><option>Suporte e infraestrutura de TI</option><option>Sistemas e gestão clínica</option><option>Automação e inteligência artificial</option><option>Segurança e proteção de dados</option><option>Site e presença digital</option><option>Backup e soluções em nuvem</option><option>Quero avaliar todas as soluções</option></select><ChevronDown size={16}/></span></label><button className="button button-primary form-submit" type="submit">Enviar pelo WhatsApp <ArrowRight size={17}/></button>{notice && <p className="form-notice" role="status">{notice}</p>}<small className="privacy-note">Seus dados serão usados somente para responder ao seu contato.</small></form>
        </div></section>

      <footer className="footer"><div className="container footer-main"><a className="brand footer-brand" href="#inicio"><span className="brand-mark"><HeartPulse size={25}/></span><span className="brand-name"><strong>Clicar e Criar</strong><b>SAÚDE</b></span></a><p>Tecnologia a serviço de quem cuida.</p><a href="#inicio" className="back-top">Voltar ao topo ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Clicar e Criar Saúde. Todos os direitos reservados.</span><span>Feito para conectar tecnologia e cuidado.</span></div></footer>
    </main>
  );
}
