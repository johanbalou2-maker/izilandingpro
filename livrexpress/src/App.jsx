import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer2, ArrowRight, CheckCircle2, X, MapPin, Package, Phone, User, DollarSign } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Navbar morphing
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'navbar-scrolled', targets: '.navbar-container' }
      });

      // Hero animation
      gsap.from('.hero-element', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2
      });

      // Feature cards animation
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: '.features-section',
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });

      // Philosophy animation
      gsap.from('.philosophy-line', {
        scrollTrigger: {
          trigger: '.philosophy-section',
          start: 'top 70%',
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });

      // Protocol pinning (Desktop only)
      let mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray('.protocol-card');
        cards.forEach((card, i) => {
          if (i < cards.length - 1) {
            ScrollTrigger.create({
              trigger: card,
              start: 'top top',
              endTrigger: '.protocol-section',
              end: 'bottom bottom',
              pin: true,
              pinSpacing: false,
            });
            
            gsap.to(card, {
              scale: 0.9,
              opacity: 0.5,
              filter: 'blur(20px)',
              scrollTrigger: {
                trigger: cards[i + 1],
                start: 'top bottom',
                end: 'top top',
                scrub: true,
              }
            });
          }
        });
        
        // Last card pinning
        ScrollTrigger.create({
          trigger: cards[cards.length - 1],
          start: 'top top',
          end: '+=50%',
          pin: true,
        });
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="bg-background min-h-screen text-dark relative">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

// Components

function Navbar({ onOpenModal }) {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="navbar-container flex items-center justify-between px-4 sm:px-6 py-3 rounded-[3rem] transition-all duration-500 bg-transparent text-[#F2F0E9] w-full max-w-5xl [&.navbar-scrolled]:bg-background/80 [&.navbar-scrolled]:backdrop-blur-xl [&.navbar-scrolled]:text-dark [&.navbar-scrolled]:shadow-sm [&.navbar-scrolled]:border [&.navbar-scrolled]:border-dark/10">
        <div className="font-title font-bold text-lg sm:text-xl tracking-tight">LivrExpress</div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover:-translate-y-[1px] transition-transform">Fonctionnalités</a>
          <a href="#philosophy" className="hover:-translate-y-[1px] transition-transform">Manifeste</a>
          <a href="#protocol" className="hover:-translate-y-[1px] transition-transform">Protocole</a>
        </div>
        <button onClick={onOpenModal} className="bg-accent text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium hover:scale-105 transition-transform duration-300 overflow-hidden relative group shrink-0 ml-4">
          <span className="relative z-10">Demander un devis</span>
        </button>
      </nav>
    </div>
  );
}

function Hero({ onOpenModal }) {
  return (
    <section className="relative h-[100dvh] w-full flex items-end pb-24 px-6 md:px-12 lg:px-24">
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-bg.jpg" 
          alt="Delivery rider traffic" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-4xl">
        <h1 className="flex flex-col text-[#F2F0E9]">
          <span className="hero-element font-title font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight mb-2">
            LivrExpress est le
          </span>
          <span className="hero-element font-dramatic italic text-7xl md:text-9xl lg:text-[12rem] leading-[0.8] tracking-tighter text-accent">
            Mouvement.
          </span>
        </h1>
        <p className="hero-element text-[#F2F0E9]/80 font-sans text-lg md:text-xl mt-8 max-w-xl">
          Livraison rapide de colis en 2 heures à Dakar.
        </p>
        <div className="hero-element mt-10">
          <button onClick={onOpenModal} className="bg-accent text-white px-8 py-4 rounded-full text-lg font-medium hover:scale-105 transition-transform duration-300 flex items-center gap-2">
            Demander un devis
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="features-section py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-title font-bold text-3xl md:text-4xl mb-16 text-center">Artefacts Fonctionnels</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Rapidité - Melangeur Diagnostique */}
          <div className="feature-card bg-white border border-dark/5 rounded-[2rem] p-8 shadow-sm relative overflow-hidden h-[400px] flex flex-col">
            <h3 className="font-title font-bold text-xl mb-2">Rapidité</h3>
            <p className="text-dark/70 text-sm mb-8">En 2 heures, c'est réglé.</p>
            <div className="flex-1 relative flex items-center justify-center">
              <DiagnosticMixer />
            </div>
          </div>

          {/* Card 2: Fiabilité - Machine a Ecrire Telemetrie */}
          <div className="feature-card bg-white border border-dark/5 rounded-[2rem] p-8 shadow-sm relative overflow-hidden h-[400px] flex flex-col">
            <h3 className="font-title font-bold text-xl mb-2">Fiabilité</h3>
            <p className="text-dark/70 text-sm mb-8">Un suivi précis à chaque étape.</p>
            <div className="flex-1 bg-dark/5 rounded-2xl p-6 relative font-mono text-xs flex flex-col">
              <div className="absolute top-4 right-4 flex items-center gap-2 text-[10px] text-accent font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                Flux en direct
              </div>
              <div className="mt-8 flex-1">
                <TelemetryTypewriter />
              </div>
            </div>
          </div>

          {/* Card 3: Prix abordable - Planificateur Protocole Curseur */}
          <div className="feature-card bg-white border border-dark/5 rounded-[2rem] p-8 shadow-sm relative overflow-hidden h-[400px] flex flex-col">
            <h3 className="font-title font-bold text-xl mb-2">Prix abordable</h3>
            <p className="text-dark/70 text-sm mb-8">La qualité sans se ruiner.</p>
            <div className="flex-1 bg-[#F2F0E9]/50 rounded-2xl p-4 flex flex-col justify-between">
              <PlannerCursor />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function DiagnosticMixer() {
  const [cards, setCards] = useState([
    { id: 1, text: "Prise en charge immédiate", color: "bg-primary" },
    { id: 2, text: "Acheminement direct", color: "bg-accent" },
    { id: 3, text: "Livraison confirmée", color: "bg-dark" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newCards = [...prev];
        const last = newCards.pop();
        newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-[200px] h-[160px]">
      {cards.map((card, index) => {
        const isTop = index === 0;
        const isMiddle = index === 1;
        return (
          <div
            key={card.id}
            className={`absolute left-0 right-0 h-16 rounded-xl flex items-center justify-center text-white text-xs font-mono font-medium transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${card.color}`}
            style={{
              top: `${index * 35}px`,
              scale: 1 - index * 0.05,
              opacity: 1 - index * 0.2,
              zIndex: 10 - index,
              boxShadow: isTop ? '0 10px 30px -10px rgba(0,0,0,0.3)' : 'none'
            }}
          >
            {card.text}
          </div>
        );
      })}
    </div>
  );
}

function TelemetryTypewriter() {
  const [text, setText] = useState('');
  const fullText = "> RECEPTION COMMANDE...\n> ASSIGNATION LIVREUR: CONFIRMEE\n> EN TRANSIT: SECTEUR ALMADIES\n> ETA: 14 MIN\n> STATUT: SECURISE";
  
  useEffect(() => {
    let currentIndex = 0;
    setText('');
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        currentIndex = 0;
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="whitespace-pre-wrap text-dark/80">
      {text}<span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse align-middle"></span>
    </div>
  );
}

function PlannerCursor() {
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const cursorRef = useRef(null);
  const targetRef = useRef(null);
  const btnRef = useRef(null);
  const [activeDay, setActiveDay] = useState(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      tl.set(cursorRef.current, { x: 0, y: 0, opacity: 0 })
        .to(cursorRef.current, { opacity: 1, duration: 0.3 })
        .to(cursorRef.current, { 
          x: 100, y: 40, 
          duration: 1, 
          ease: "power2.inOut" 
        })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .call(() => setActiveDay(2))
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { 
          x: 140, y: 120, 
          duration: 0.8, 
          ease: "power2.inOut",
          delay: 0.5
        })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .to(btnRef.current, { scale: 0.95, duration: 0.1 }, "<")
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(btnRef.current, { scale: 1, duration: 0.1 }, "<")
        .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.5 })
        .call(() => setActiveDay(null));
        
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col pt-4">
      <div className="flex justify-between px-2 mb-6">
        {days.map((day, i) => (
          <div 
            key={i} 
            ref={i === 2 ? targetRef : null}
            className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-mono transition-colors duration-300 ${activeDay === i ? 'bg-accent text-white' : 'bg-dark/10 text-dark/50'}`}
          >
            {day}
          </div>
        ))}
      </div>
      
      <div className="mt-auto flex justify-end">
        <div ref={btnRef} className="bg-primary text-white text-xs px-4 py-2 rounded-lg">
          Valider Tarif
        </div>
      </div>

      <div ref={cursorRef} className="absolute top-0 left-0 z-10 pointer-events-none drop-shadow-md">
        <MousePointer2 className="text-dark fill-white w-6 h-6" />
      </div>
    </div>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" className="philosophy-section relative py-40 px-6 md:px-12 lg:px-24 bg-dark text-[#F2F0E9] overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=2000" 
          alt="Organic Texture" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-16">
        <p className="philosophy-line text-lg md:text-2xl font-sans text-[#F2F0E9]/70 max-w-2xl">
          La plupart des services de livraison se concentrent sur : l'accumulation de colis et les tournées interminables.
        </p>
        <h2 className="philosophy-line font-dramatic italic text-5xl md:text-7xl lg:text-8xl leading-[1.1]">
          Nous nous concentrons sur : <span className="text-accent not-italic font-title font-bold">le flux continu.</span>
        </h2>
      </div>
    </section>
  );
}

function Protocol() {
  const steps = [
    {
      id: "01",
      title: "Réception & Analyse",
      desc: "Dès votre demande, notre algorithme identifie le coursier le plus proche et le trajet le plus fluide dans Dakar.",
      viz: <Helix />
    },
    {
      id: "02",
      title: "Extraction & Transit",
      desc: "Le colis est récupéré. Le suivi GPS s'active. La trajectoire est optimisée en temps réel pour éviter le trafic.",
      viz: <Scanner />
    },
    {
      id: "03",
      title: "Livraison Confirmée",
      desc: "Remise en main propre sécurisée. En moins de 120 minutes. Le cycle est complet.",
      viz: <PulseWave />
    }
  ];

  return (
    <section id="protocol" className="protocol-section bg-background">
      {steps.map((step, i) => (
        <div key={step.id} className="protocol-card min-h-[100dvh] md:h-[100dvh] w-full flex items-center justify-center py-24 px-6 md:p-12 relative md:sticky md:top-0 bg-background">
          <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div className="order-2 md:order-1 flex justify-center">
              <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-[3rem] bg-dark/5 border border-dark/10 flex items-center justify-center relative overflow-hidden">
                {step.viz}
              </div>
            </div>

            <div className="order-1 md:order-2 flex flex-col gap-6">
              <span className="font-mono text-accent text-xl font-medium">[{step.id}]</span>
              <h2 className="font-title font-bold text-4xl md:text-6xl text-dark">{step.title}</h2>
              <p className="font-sans text-xl text-dark/70 max-w-md">{step.desc}</p>
            </div>

          </div>
        </div>
      ))}
    </section>
  );
}

function Helix() {
  return (
    <div className="relative w-32 h-32 animate-[spin_10s_linear_infinite]">
      {[...Array(6)].map((_, i) => (
        <div 
          key={i}
          className="absolute inset-0 border border-primary/40 rounded-full"
          style={{ transform: `rotateX(60deg) rotateZ(${i * 30}deg)` }}
        ></div>
      ))}
    </div>
  );
}

function Scanner() {
  const scanRef = useRef(null);
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(scanRef.current, {
        y: 200,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "power1.inOut"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-48 h-48 flex flex-wrap gap-2 justify-center content-center">
      {[...Array(36)].map((_, i) => (
        <div key={i} className="w-6 h-6 bg-dark/10 rounded-sm"></div>
      ))}
      <div ref={scanRef} className="absolute top-4 left-0 right-0 h-1 bg-accent shadow-[0_0_15px_rgba(204,88,51,0.8)] z-10"></div>
    </div>
  );
}

function PulseWave() {
  return (
    <svg viewBox="0 0 100 50" className="w-full h-full stroke-accent fill-none stroke-[2px] opacity-80" strokeLinecap="round" strokeLinejoin="round">
      <path 
        d="M 0 25 L 20 25 L 30 10 L 45 40 L 55 15 L 65 35 L 75 25 L 100 25"
        className="animate-[dash_2s_linear_infinite]"
        strokeDasharray="200"
        strokeDashoffset="200"
      />
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </svg>
  );
}

function Pricing({ onOpenModal }) {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-title font-bold text-4xl md:text-5xl text-dark mb-4">Tarification Transparente</h2>
          <p className="font-sans text-lg text-dark/70">Des formules adaptées à votre volume d'expédition.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Tier 1 */}
          <div className="bg-white border border-dark/5 rounded-[2rem] p-8 shadow-sm hover:translate-y-[-4px] transition-transform duration-300">
            <h3 className="font-mono text-dark/60 text-sm mb-4 uppercase tracking-widest">Essentiel</h3>
            <div className="font-title font-bold text-4xl mb-6">1500F <span className="text-lg font-normal text-dark/50">/colis</span></div>
            <ul className="space-y-4 mb-8 text-sm">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Livraison en 4h</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Suivi basique</li>
              <li className="flex items-center gap-3 text-dark/30"><CheckCircle2 className="w-5 h-5" /> Support prioritaire</li>
            </ul>
            <button onClick={onOpenModal} className="w-full py-3 rounded-xl border border-dark/10 font-medium hover:bg-dark/5 transition-colors">Choisir Essentiel</button>
          </div>

          {/* Tier 2 */}
          <div className="bg-primary text-[#F2F0E9] rounded-[2rem] p-10 shadow-xl scale-100 md:scale-105 z-10 relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-accent rounded-t-[2rem]"></div>
            <h3 className="font-mono text-[#F2F0E9]/60 text-sm mb-4 uppercase tracking-widest">Performance</h3>
            <div className="font-title font-bold text-5xl mb-6">2500F <span className="text-lg font-normal text-[#F2F0E9]/50">/colis</span></div>
            <ul className="space-y-4 mb-8 text-sm">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Livraison en 2h chrono</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Suivi en temps réel</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Support prioritaire</li>
            </ul>
            <button onClick={onOpenModal} className="w-full py-4 rounded-xl bg-accent text-white font-medium hover:scale-105 transition-transform duration-300">Demander un devis</button>
          </div>

          {/* Tier 3 */}
          <div className="bg-white border border-dark/5 rounded-[2rem] p-8 shadow-sm hover:translate-y-[-4px] transition-transform duration-300">
            <h3 className="font-mono text-dark/60 text-sm mb-4 uppercase tracking-widest">Entreprise</h3>
            <div className="font-title font-bold text-4xl mb-6">Sur devis</div>
            <ul className="space-y-4 mb-8 text-sm">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Volume mensuel garanti</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> API d'intégration</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Gestionnaire de compte dédié</li>
            </ul>
            <button onClick={onOpenModal} className="w-full py-3 rounded-xl border border-dark/10 font-medium hover:bg-dark/5 transition-colors">Contacter les ventes</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-dark text-[#F2F0E9] rounded-t-[4rem] pt-24 pb-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-title font-bold text-3xl mb-4">LivrExpress</h2>
            <p className="text-[#F2F0E9]/60 max-w-sm mb-8">Livraison rapide de colis en 2 heures à Dakar. Le mouvement, redéfini.</p>
            <div className="inline-flex items-center gap-3 bg-[#F2F0E9]/10 px-4 py-2 rounded-full border border-[#F2F0E9]/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-mono text-xs text-[#F2F0E9]/80 uppercase tracking-wider">Système Opérationnel</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#F2F0E9]/40 mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#features" className="hover:text-accent transition-colors">Fonctionnalités</a></li>
              <li><a href="#philosophy" className="hover:text-accent transition-colors">Manifeste</a></li>
              <li><a href="#protocol" className="hover:text-accent transition-colors">Protocole</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#F2F0E9]/40 mb-6">Légal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">CGV</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#F2F0E9]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F2F0E9]/40 font-mono">
          <div>© {new Date().getFullYear()} LivrExpress. Tous droits réservés.</div>
          <div>Fait avec le vibe coding.</div>
        </div>
      </div>
    </footer>
  );
}

function QuoteModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-auto md:max-h-[800px] animate-in fade-in zoom-in duration-300">
        
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white/50 hover:bg-white/80 p-2 rounded-full backdrop-blur-md transition-colors">
          <X className="w-5 h-5 text-dark" />
        </button>

        <div className="w-full md:w-1/2 p-6 sm:p-10 overflow-y-auto">
          <h2 className="font-title font-bold text-3xl md:text-4xl mb-2 text-dark">Demander une expédition</h2>
          <p className="text-dark/60 mb-8 text-sm">Remplissez les informations ci-dessous pour obtenir un devis immédiat.</p>
          
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onClose(); alert('Demande envoyée ! Notre équipe vous contactera sous peu.'); }}>
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                <input type="text" placeholder="Nom complet" required className="w-full bg-dark/5 border border-dark/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                <input type="tel" placeholder="Numéro de téléphone" required className="w-full bg-dark/5 border border-dark/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                <input type="text" placeholder="Départ (ex: Almadies)" required className="w-full bg-dark/5 border border-dark/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm" />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
                <input type="text" placeholder="Destination (ex: Plateau)" required className="w-full bg-dark/5 border border-dark/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-sm" />
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="relative">
                <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                <input type="text" placeholder="Que voulez-vous livrer ?" required className="w-full bg-dark/5 border border-dark/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
              </div>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/40" />
                <input type="number" placeholder="Budget estimé (FCFA)" className="w-full bg-dark/5 border border-dark/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
              </div>
            </div>

            <button type="submit" className="w-full bg-accent text-white py-4 rounded-xl font-medium text-lg hover:scale-[1.02] transition-transform duration-300 mt-4 shadow-lg shadow-accent/20">
              Confirmer la demande
            </button>
          </form>
        </div>

        <div className="w-full md:w-1/2 bg-dark/5 relative min-h-[300px] md:min-h-full">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123611.83155811771!2d-17.51996561214041!3d14.731771971714397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQzJzU0LjQiTiAxN8KwMjcnMTkuNyJX!5e0!3m2!1sfr!2ssn!4v1680000000000!5m2!1sfr!2ssn" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: "grayscale(100%) contrast(1.2) opacity(0.8)" }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
          ></iframe>
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-white/20 via-transparent to-transparent"></div>
        </div>
        
      </div>
    </div>
  );
}
