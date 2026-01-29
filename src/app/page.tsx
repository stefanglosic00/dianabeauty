'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowRight, Star, Sparkles, Feather, Flower2, Play, Plus, Minus, MapPin, Phone, Clock, Send, Instagram, Quote } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

export default function DianaEtherealHome() {
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPriceListOpen, setIsPriceListOpen] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const [activeIgDot, setActiveIgDot] = useState(0);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]); 

  // --- DATA ---
  const services = [
     { title: "Ten luminos", icon: <Sparkles className="w-6 h-6"/>, desc: "Tratamente faciale pentru hidratare, lifting și strălucire naturală.", price: "de la 250 lei" },
     { title: "Hair style", icon: <Feather className="w-6 h-6"/>, desc: "Tuns de precizie și colorare organică adaptată fizionomiei tale.", price: "de la 150 lei" },
     { title: "Spa manichiură", icon: <Flower2 className="w-6 h-6"/>, desc: "Tratamente restaurative pentru mâini și unghii, cu uleiuri esențiale.", price: "de la 120 lei" },
   ];

  const reviews = [
    { text: "Am încercat serviciul Pensat stilizat sprâncene la Diana Beauty și rezultatele sunt uimitoare! Pielea mea este fină, fără iritații, și procedura a fost rapidă și confortabilă. Recomand cu drag tuturor!", author: "Ana M", role: "Clientă din Buzău" },
    { text: "Am încercat serviciul Pensat stilizat sprâncene la Diana Beauty și rezultatele sunt uimitoare! Pielea mea este fină, fără iritații, și procedura a fost rapidă și confortabilă. Recomand cu drag tuturor!", author: "Ioana P", role: "Clientă din Buzău" },
    { text: "Vopsitul și stilizarea sprâncenelor la Diana Beauty sunt perfecte! Personalul este prietenos și atent la detalii. Mă simt mult mai încrezătoare și arăt natural, dar îngrijit.", author: "Elena D", role: "Clientă din Buzău" },
  ];

  const instagramPosts = [
    "/ig1.jpg", "/ig2.jpg", "/ig3.jpg", "/ig4.jpg", "/ig5.jpg"
  ];

  const allPrices = [
    { category: "Hair Styling", items: [{ name: "Tuns damă", price: "150 lei" }, { name: "Vopsit rădăcină", price: "200 lei" }, { name: "Balayage", price: "450 lei" }] },
    { category: "Cosmetică", items: [{ name: "Curățare profundă", price: "250 lei" }, { name: "Microneedling", price: "400 lei" }, { name: "Masaj facial", price: "100 lei" }] },
    { category: "Manichiură și pedichiură", items: [{ name: "Manichiură semi", price: "120 lei" }, { name: "Pedichiură spa", price: "150 lei" }, { name: "Construcție gel", price: "250 lei" }] },
  ];

  const faqs = [
    { question: "Cum mă pot programa?", answer: "Poți face o programare folosind formularul de mai jos, telefonic la 0700 123 456 sau trimițându-ne un mesaj pe WhatsApp." },
    { question: "Ce produse folosiți?", answer: "Lucrăm exclusiv cu game organice și dermatocosmetice premium, netestate pe animale, precum Oway și Kevin Murphy." },
    { question: "Care este politica de anulare?", answer: "Te rugăm să ne anunți cu cel puțin 24 de ore înainte dacă dorești să anulezi sau să reprogramezi vizita." },
    { question: "Aveți locuri de parcare?", answer: "Da, oferim 2 locuri de parcare rezervate clienților chiar în fața salonului." },
  ];

  // --- LOGIC ---
  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, clientWidth } = scrollContainerRef.current;
        const index = Math.round(scrollLeft / clientWidth);
        setActiveDot(index);
      }
    };
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  useEffect(() => {
    const handleIgScroll = () => {
      const igContainer = document.querySelector('.ig-scroll-container') as HTMLElement;
      if (igContainer) {
        const { scrollLeft, clientWidth } = igContainer;
        const index = Math.round(scrollLeft / (clientWidth / 5)); // Assuming 5 images
        setActiveIgDot(index);
      }
    };
    const igContainer = document.querySelector('.ig-scroll-container') as HTMLElement;
    if (igContainer) {
      igContainer.addEventListener('scroll', handleIgScroll);
      return () => igContainer.removeEventListener('scroll', handleIgScroll);
    }
  }, []);

  const scrollToCard = (index: number) => {
      if (scrollContainerRef.current) {
          const width = scrollContainerRef.current.clientWidth;
          scrollContainerRef.current.scrollTo({ left: width * index, behavior: 'smooth' });
      }
   };

   const scrollToIgCard = (index: number) => {
     const igContainer = document.querySelector('.ig-scroll-container') as HTMLElement;
     if (igContainer) {
       const width = igContainer.clientWidth / 5; // Assuming 5 images
       igContainer.scrollTo({ left: width * index, behavior: 'smooth' });
     }
   };

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  useEffect(() => {
    if (isMenuOpen || isPriceListOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen, isPriceListOpen]);

  return (
    <div className="min-h-screen font-body text-diana-dark selection:bg-diana-rose selection:text-white relative overflow-hidden">
      
      {/* --- ANIMATED BACKGROUND --- */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
         <motion.div style={{ y: y1 }} className="absolute top-0 left-[-10%] w-96 h-96 bg-diana-rose/20 rounded-full blur-[100px] animate-blob"></motion.div>
         <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-diana-rose/10 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
         <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-diana-gold/20 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      {/* --- NAVBAR --- */}
      <nav 
        className="fixed left-0 right-0 z-[60] glass h-20 flex items-center px-6 md:px-8 transition-all justify-between shadow-sm border-x-0 border-t-0 rounded-none"
        style={{ top: 'var(--promo-height)' }}
      >
           <div className="flex items-center gap-2">
              <span className="font-heading text-3xl tracking-tighter font-bold text-diana-dark">DIANA<span className="text-diana-rose">.</span></span>
           </div>

           <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-[0.2em] uppercase text-diana-dark/70">
              <a href="#essence" className="hover:text-diana-rose transition">Poveste</a>
              <a href="#rituals" className="hover:text-diana-rose transition">Servicii</a>
              <a href="#reviews" className="hover:text-diana-rose transition">Recenzii</a>
              <a href="#faq" className="hover:text-diana-rose transition">Întrebări</a>
              <a href="#contact" className="hover:text-diana-rose transition">Contact</a>
           </div>

           <div className="flex items-center gap-4">
               <a href="tel:+40700123456" className="hidden md:flex items-center gap-2 bg-diana-rose text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-diana-dark transition duration-500 shadow-lg shadow-diana-rose/20">
                  Programare
               </a>
               <button onClick={() => setIsMenuOpen(true)} className="md:hidden p-2 text-diana-dark hover:text-diana-rose transition">
                  <Menu size={28} />
               </button>
           </div>
      </nav>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
          {isMenuOpen && (
              <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] bg-white/98 backdrop-blur-xl flex flex-col justify-center items-center text-diana-dark md:hidden"
              >
                  <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 p-2 rounded-full bg-gray-50 text-diana-dark hover:bg-diana-rose hover:text-white transition"><X size={32} /></button>
                  <div className="flex flex-col text-center">
                    {['Poveste', 'Servicii', 'Recenzii', 'FAQ', 'Contact'].map((item, i) => (
                       <div key={item}>
                          <a
                             href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}
                             className="font-heading text-3xl hover:text-diana-rose transition active:scale-95 block py-4"
                          >
                             {item}
                          </a>
                          {i < 4 && (
                             <div className="h-0.5 bg-gradient-to-r from-transparent via-diana-rose/70 to-transparent"></div>
                          )}
                       </div>
                    ))}
                  </div>
              </motion.div>
          )}
      </AnimatePresence>

      {/* --- PRICE LIST MODAL --- */}
      <AnimatePresence>
          {isPriceListOpen && (
              <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex justify-end"
                  onClick={() => setIsPriceListOpen(false)}
              >
                  <motion.div 
                      initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }}
                      className="w-full max-w-md bg-white h-full p-8 overflow-y-auto shadow-2xl relative"
                      onClick={(e) => e.stopPropagation()}
                  >
                      <button onClick={() => setIsPriceListOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full"><X size={24}/></button>
                      <h2 className="font-heading text-3xl mb-8 mt-4">Lista de prețuri</h2>
                      <div className="space-y-10">
                          {allPrices.map((cat, i) => (
                              <div key={i}>
                                  <h3 className="font-bold uppercase tracking-widest text-diana-rose mb-4 border-b border-gray-100 pb-2">{cat.category}</h3>
                                  <ul className="space-y-4">
                                      {cat.items.map((item, j) => (
                                          <li key={j} className="flex justify-between text-sm text-gray-600">
                                              <span>{item.name}</span>
                                              <span className="font-bold text-diana-dark">{item.price}</span>
                                          </li>
                                      ))}
                                  </ul>
                              </div>
                          ))}
                      </div>
                      <div className="mt-12 pt-6 border-t border-gray-100 text-center">
                          <p className="text-xs text-gray-400 mb-4">Prețurile pot varia în funcție de complexitate.</p>
                          <a href="tel:0700123456" className="block w-full bg-diana-dark text-white py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-diana-rose transition">Programare Telefonică</a>
                      </div>
                  </motion.div>
              </motion.div>
          )}
      </AnimatePresence>

      {/* --- MOBILE HERO --- */}
      <header className="md:hidden relative h-screen w-full overflow-hidden">
         <Image src="/hero-ethereal.png" alt="Diana Beauty Portrait" fill className="object-cover" priority />
         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
         <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8 z-10 text-white">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="pt-32">
               <div className="inline-block border-b border-diana-rose pb-2 mb-6">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/90">Beauty & Wellness</span>
               </div>
               <h1 className="font-heading text-6xl leading-[1.1] mb-6 text-white drop-shadow-lg">
                  Redescoperă <br/> <span className="italic text-diana-rose-light">frumusețea.</span>
               </h1>
               <div className="flex flex-col gap-4 w-full max-w-xs mx-auto mt-8">
                  <a href="#rituals" className="bg-diana-rose text-white w-full py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-diana-rose transition shadow-lg">Servicii</a>
                  <a href="#contact" className="bg-white/10 backdrop-blur-md border border-white/40 text-white w-full py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-diana-dark transition">Contact</a>
               </div>
            </motion.div>
         </div>
      </header>

      {/* --- DESKTOP HERO (FULL SCREEN VIDEO) --- */}
      <header className="hidden md:flex relative h-screen w-full overflow-hidden items-center">
         {/* Video Background */}
         <div className="absolute inset-0 z-0">
             <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                 <source src="/hero.mp4" type="video/mp4" />
                 {/* Fallback */}
                 <Image src="/hero-ethereal.png" alt="Hero Fallback" fill className="object-cover" />
             </video>
             {/* Gradient Overlay for Text Readability */}
             <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"></div>
         </div>

         {/* Content - Left Aligned */}
         <div className="max-w-7xl mx-auto w-full px-6 relative z-10">
            <motion.div 
                initial={{ opacity: 0, x: -50 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ duration: 1, delay: 0.2 }} 
                className="max-w-xl text-white"
            >
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-[1px] bg-diana-rose"></div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-diana-rose">Beauty & Wellness</span>
               </div>
               <h1 className="font-heading text-7xl md:text-8xl leading-[1.1] mb-8 text-white drop-shadow-lg">
                  Redescoperă <br/> <span className="italic text-diana-rose">frumusețea.</span>
               </h1>
               <p className="text-xl text-gray-200 mb-10 leading-relaxed font-light drop-shadow-md">
                  Un sanctuar unde estetica avansată întâlnește relaxarea absolută. Lasă-te răsfățată de experții noștri.
               </p>
               <div className="flex items-center gap-6">
                  <a href="#rituals" className="bg-diana-rose text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-diana-dark transition shadow-xl">
                     Vezi serviciile
                  </a>
                  <a href="#contact" className="border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-diana-dark transition">
                     Contact
                  </a>
               </div>
            </motion.div>
         </div>
      </header>

      {/* --- SCROLLING TEXT --- */}
      <div className="overflow-hidden py-4 bg-white/30 backdrop-blur-sm border-y border-diana-rose/10">
         <motion.div animate={{ x: [0, -1000] }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} className="flex whitespace-nowrap gap-16 text-4xl font-heading text-diana-rose/40 items-center">
            {[...Array(8)].map((_, i) => (
               <span key={i}>Estetică facială <span className="text-diana-gold mx-4 text-2xl">✦</span> Hair styling <span className="text-diana-gold mx-4 text-2xl">✦</span> Relaxare</span>
            ))}
         </motion.div>
      </div>

      {/* --- SERVICES --- */}
      <section id="rituals" className="py-32 px-6">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
               <span className="text-diana-gold text-sm font-bold uppercase tracking-[0.2em]">Serviciile noastre</span>
               <h2 className="font-heading text-5xl md:text-6xl mt-4">Tratamente premium</h2>
            </div>

            <div ref={scrollContainerRef} className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-8 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory md:snap-none hide-scrollbar">
               {services.map((item, i) => (
                  <div key={i} className="min-w-full md:min-w-0 snap-center glass p-10 rounded-[2rem] hover:shadow-2xl hover:shadow-diana-rose/10 transition duration-500 group flex flex-col">
                     <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-diana-rose mb-8 shadow-sm group-hover:bg-diana-rose group-hover:text-white transition duration-500 shrink-0">{item.icon}</div>
                     <h3 className="font-heading text-3xl mb-4 text-diana-dark">{item.title}</h3>
                     <p className="text-gray-500 leading-relaxed mb-8 text-sm flex-grow">{item.desc}</p>
                     <div className="flex justify-between items-center border-t border-diana-rose/10 pt-6 mt-auto">
                        <span className="text-xs font-bold uppercase tracking-widest text-diana-gold">{item.price}</span>
                        <div className="w-8 h-8 rounded-full border border-diana-rose/20 flex items-center justify-center text-diana-rose group-hover:bg-diana-rose group-hover:border-diana-rose group-hover:text-white transition"><ArrowRight size={14}/></div>
                     </div>
                  </div>
               ))}
            </div>

            <div className="flex md:hidden justify-center gap-2 mt-6">
                {services.map((_, i) => (
                    <button key={i} onClick={() => scrollToCard(i)} className={`transition-all duration-300 rounded-full ${activeDot === i ? 'w-8 h-2 bg-diana-rose' : 'w-2 h-2 bg-diana-rose/30'}`} aria-label={`Go to slide ${i + 1}`}/>
                ))}
            </div>

            <div className="text-center mt-12">
                <button onClick={() => setIsPriceListOpen(true)} className="inline-flex items-center gap-2 border-b border-diana-dark pb-1 text-sm font-bold uppercase tracking-widest hover:text-diana-rose hover:border-diana-rose transition">
                    Vezi lista completă de prețuri <Plus size={16}/>
                </button>
            </div>
         </div>
      </section>

      {/* --- NEW: REVIEWS SECTION --- */}
      <section id="reviews" className="py-24 px-6 bg-white/40">
          <div className="max-w-7xl mx-auto text-center">
              <div className="mb-16">
                  <span className="text-diana-gold text-sm font-bold uppercase tracking-[0.2em]">Testimoniale</span>
                  <h2 className="font-heading text-5xl mt-4">Ce spun clienții</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                  {reviews.map((review, i) => (
                      <div key={i} className="glass p-10 rounded-[2rem] relative">
                          <Quote className="absolute top-8 left-8 text-diana-rose/20 w-12 h-12" />
                          <div className="flex justify-center text-diana-gold mb-6"><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/></div>
                          <p className="text-lg italic text-gray-600 mb-8 leading-relaxed">"{review.text}"</p>
                          <div>
                              <h4 className="font-heading text-xl">{review.author}</h4>
                              <p className="text-xs uppercase tracking-widest text-diana-rose mt-1">{review.role}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* --- GALLERY & INTERIOR --- */}
      <section id="gallery" className="py-24 px-6">
         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="font-heading text-5xl mb-8 leading-tight">Un spațiu creat <br/> pentru <span className="italic text-diana-rose">tine.</span></h2>
               <p className="text-gray-600 mb-10 font-light leading-relaxed">
                  Pășește în lumea noastră. Texturi fine, lumini calde și parfumuri botanice. 
                  Fiecare colț este gândit să te ajute să te deconectezi de agitație.
               </p>
               <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
                  <Image src="/interior-ethereal-1.png" alt="Interior Salon" fill className="object-cover hover:scale-105 transition duration-1000" />
               </div>
            </div>
            <div className="space-y-8 md:pt-24">
               <div className="relative h-[300px] w-full rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
                  <Image src="/interior-ethereal-2.png" alt="Detalii Salon" fill className="object-cover hover:scale-105 transition duration-1000" />
               </div>
               <div className="glass p-8 rounded-3xl">
                  <div className="flex text-diana-gold mb-4 gap-1"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/></div>
                  <p className="font-heading text-2xl italic text-gray-800 mb-4">"Absolut divin. Tratamentul facial a fost cel mai bun pe care l-am avut vreodată."</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-diana-rose">— Elena M.</p>
               </div>
            </div>
         </div>
      </section>

      {/* --- NEW: INSTAGRAM FEED --- */}
      <section className="py-12 md:py-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:justify-between items-start md:items-end mb-12 gap-4 md:gap-0">
                  <div>
                      <span className="text-diana-rose text-xs font-bold uppercase tracking-widest">Social Media</span>
                      <h2 className="font-heading text-4xl mt-2">@dianabeautyofficial</h2>
                  </div>
                  <a href="#" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-diana-rose transition border-b border-diana-dark pb-1">
                      Urmărește-ne <Instagram size={16}/>
                  </a>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
                  {instagramPosts.map((post, i) => (
                      <div key={i} className="min-w-[200px] h-[200px] md:min-w-[250px] md:h-[250px] relative rounded-xl overflow-hidden snap-center bg-gray-100 shrink-0 border border-white shadow-sm group cursor-pointer">
                          <Image src={post} alt={`Instagram ${i}`} fill className="object-cover group-hover:scale-110 transition duration-700" />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white">
                              <Instagram />
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section id="faq" className="py-24 px-6">
         <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
               <span className="text-diana-gold text-sm font-bold uppercase tracking-[0.2em]">Întrebări frecvente</span>
               <h2 className="font-heading text-5xl mt-4">Tot ce trebuie să știi</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <button onClick={() => toggleFAQ(index)} className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none">
                    <span className="font-heading text-2xl text-diana-dark">{faq.question}</span>
                    <span className="p-2 rounded-full bg-diana-rose/10 text-diana-rose">{openFAQ === index ? <Minus size={20} /> : <Plus size={20} />}</span>
                  </button>
                  <AnimatePresence>
                    {openFAQ === index && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="px-8 pb-8 text-gray-600 leading-relaxed">{faq.answer}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* --- CONTACT & FOOTER --- */}
      <footer id="contact" className="bg-diana-dark text-diana-light pt-24 pb-10 px-6 mt-20 relative overflow-hidden rounded-t-[3rem]">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-diana-rose/10 rounded-full blur-[150px] pointer-events-none"></div>
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 mb-20">
               <div>
                  <span className="text-diana-gold text-sm font-bold uppercase tracking-[0.2em] mb-4 block">Contactează-ne</span>
                  <h2 className="font-heading text-5xl md:text-6xl text-white mb-8">Ești gata pentru o schimbare?</h2>
                  <div className="space-y-10 mt-12">
                     <div className="flex items-start gap-6">
                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-diana-rose shrink-0 border border-white/20"><MapPin size={24} /></div>
                        <div><h4 className="font-bold text-white text-lg mb-1">Locație</h4><p className="text-gray-400">Strada Primăverii, Nr. 10,<br/>București, Sector 1</p></div>
                     </div>
                     <div className="flex items-start gap-6">
                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-diana-rose shrink-0 border border-white/20"><Phone size={24} /></div>
                        <div><h4 className="font-bold text-white text-lg mb-1">Telefon</h4><a href="tel:0700123456" className="text-gray-400 hover:text-diana-rose transition">0700 123 456</a></div>
                     </div>
                     <div className="flex items-start gap-6">
                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-diana-rose shrink-0 border border-white/20"><Clock size={24} /></div>
                        <div><h4 className="font-bold text-white text-lg mb-1">Program</h4><p className="text-gray-400">Luni - Vineri: 09:00 - 20:00<br/>Sâmbătă: 10:00 - 15:00</p></div>
                     </div>
                  </div>
               </div>
               <div className="bg-white/5 p-8 md:p-12 rounded-[2.5rem] border border-white/10 backdrop-blur-sm">
                  <h3 className="font-heading text-3xl mb-8 text-white">Scrie-ne un mesaj</h3>
                  <form className="space-y-6">
                     <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Nume</label><input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-diana-rose focus:bg-white/10 transition" /></div>
                        <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Telefon</label><input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-diana-rose focus:bg-white/10 transition" /></div>
                     </div>
                     <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Email</label><input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-diana-rose focus:bg-white/10 transition" /></div>
                     <div className="space-y-2"><label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-2">Mesaj</label><textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-diana-rose focus:bg-white/10 transition"></textarea></div>
                     <button className="w-full bg-diana-rose text-white font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-white hover:text-diana-dark transition duration-300 flex items-center justify-center gap-2 shadow-lg shadow-diana-rose/20">Trimite Mesajul <Send size={18} /></button>
                  </form>
               </div>
            </div>
            <div className="border-t border-white/10 pt-8 w-full flex flex-col items-center text-center text-xs tracking-widest uppercase text-gray-500">
               <p>&copy; 2026 Diana Beauty. Toate drepturile rezervate.</p>
               <div className="flex flex-col items-center gap-2 mt-4">
                   <span>Crafted in the clouds by</span>
                   <a href="https://sky.ro" className="hover:text-white transition"><Image src="/skyro.png" alt="SkyRo" width={80} height={80} /></a>
               </div>
            </div>
         </div>
      </footer>

      {/* --- WHATSAPP --- */}
      <a href="https://wa.me/40720088880" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      </a>
    </div>
  );
}