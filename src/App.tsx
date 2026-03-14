import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Flower, Menu, X, Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Over Ons', path: '/over-ons' },
    { name: 'Diensten', path: '/diensten' },
    { name: 'Prijslijst', path: '/prijslijst' },
    { name: 'Online Boeken', path: '/boeken' },
    { name: 'Blog', path: '/blog' },
    { name: 'Cadeaubonnen', path: '/cadeaubonnen' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm border-b border-brand-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <Flower className="w-8 h-8 text-brand-gold transition-transform group-hover:rotate-12" />
            <span className="font-serif text-2xl tracking-wider text-gray-900">GLOW & GO</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm uppercase tracking-widest transition-colors hover:text-brand-gold",
                  location.pathname === link.path ? "text-brand-gold font-bold" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-gray-600" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-brand-pink/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block text-lg font-serif tracking-wide",
                    location.pathname === link.path ? "text-brand-gold" : "text-gray-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-50 border-t border-brand-pink/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flower className="w-6 h-6 text-brand-gold" />
              <span className="font-serif text-xl tracking-wider">GLOW & GO</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Jouw moment van verwennerij in Rotterdam. Professionele schoonheidsbehandelingen in een luxe, ontspannen omgeving.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/glowandgo.rotterdam" className="text-gray-400 hover:text-brand-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com/glowandgo.rotterdam" className="text-gray-400 hover:text-brand-gold transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-brand-gold" />
                Rozenlaan 14, 3021 AB Rotterdam
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-gold" />
                010 – 123 45 67
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-brand-gold" />
                info@glowandgo.nl
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg">Openingstijden</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex justify-between"><span>Ma - Vr:</span> <span>09:00 – 18:00</span></li>
              <li className="flex justify-between"><span>Zaterdag:</span> <span>09:00 – 17:00</span></li>
              <li className="flex justify-between"><span>Zondag:</span> <span className="text-brand-gold italic">Gesloten</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-pink/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Glow & Go Rotterdam. Alle rechten voorbehouden.
          </p>
          <div className="flex items-center gap-2 bg-brand-pink/10 px-4 py-1 rounded-full">
            <span className="text-[10px] uppercase tracking-tighter font-bold text-brand-gold">100% Veganistisch & Cruelty-Free</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const AnnouncementBanner = () => {
  return (
    <div className="bg-brand-gold text-white py-2 px-4 text-center text-xs uppercase tracking-[0.2em] font-bold mt-20">
      Openingsaanbieding voor nieuwe klanten — April 2026!
    </div>
  );
};

// --- Pages ---

const Home = () => {
  const popularServices = [
    { title: 'Gezichtsbehandelingen', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop' },
    { title: 'Gelnagels', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop' },
    { title: 'Wenkbrauw & Wimper', img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop' },
    { title: 'Massages', img: 'https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=800&auto=format&fit=crop' },
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2000&auto=format&fit=crop" 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-white/10" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4"
        >
          <Flower className="w-12 h-12 text-brand-gold mx-auto mb-6" />
          <h1 className="text-6xl md:text-8xl font-serif mb-6 tracking-tight">Glow & Go</h1>
          <p className="text-lg md:text-xl uppercase tracking-[0.3em] text-gray-700 mb-10">
            Jouw moment van verwennerij in Rotterdam
          </p>
          <Link 
            to="/boeken" 
            className="inline-block bg-brand-gold text-white px-10 py-4 rounded-full uppercase tracking-widest text-sm font-bold hover:bg-brand-gold/90 transition-all hover:scale-105 shadow-lg"
          >
            Direct online boeken
          </Link>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8">
        <div className="inline-flex items-center gap-2 bg-brand-pink/20 px-6 py-2 rounded-full mb-4">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-gold">Sinds 2019</span>
        </div>
        <h2 className="text-4xl font-serif">Stralend en Ontspannen</h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          Bij Glow & Go draait alles om jou. Sinds 2019 bieden wij professionele schoonheidsbehandelingen in een ontspannen en luxe omgeving in het hart van Rotterdam. Onze persoonlijke aanpak en het gebruik van uitsluitend hoogwaardige producten zorgen ervoor dat je de salon met een gezonde glow verlaat.
        </p>
        <div className="flex justify-center items-center gap-8 pt-4">
          <div className="text-center">
            <span className="block text-3xl font-serif text-brand-gold">100%</span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400">Veganistisch</span>
          </div>
          <div className="w-px h-12 bg-brand-pink/30" />
          <div className="text-center">
            <span className="block text-3xl font-serif text-brand-gold">Cruelty</span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400">Free</span>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-serif mb-2">Populaire Diensten</h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs">Onze meest geboekte behandelingen</p>
          </div>
          <Link to="/diensten" className="text-brand-gold uppercase tracking-widest text-xs font-bold border-b border-brand-gold pb-1">
            Bekijk alle diensten
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularServices.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-4 relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-center group-hover:text-brand-gold transition-colors">{service.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Video Section Placeholder */}
      <section className="bg-stone-50 py-24">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif mb-12">Ervaar de Sfeer</h2>
          <div className="aspect-video bg-brand-pink/10 rounded-3xl overflow-hidden shadow-2xl relative flex items-center justify-center">
            {/* In a real app, this would be a <video> or <iframe> */}
            <div className="text-center p-8">
              <Flower className="w-16 h-16 text-brand-gold mx-auto mb-4 animate-pulse" />
              <p className="text-gray-500 italic">Sfeerimpressie video (30 sec)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Summer Campaign Section (June 2026) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-brand-pink/10 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-serif">Zomerklaar met Glow & Go</h2>
            <p className="text-gray-600 leading-relaxed">
              Bereid je voor op de zomer van 2026! Vanaf juni lanceren wij onze speciale zomercampagne met exclusieve pakketten voor een stralende huid en perfecte nagels.
            </p>
            <div className="pt-4">
              <span className="text-brand-gold font-bold uppercase tracking-widest text-sm">Binnenkort meer informatie</span>
            </div>
          </div>
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop" 
              alt="Summer Vibes" 
              className="rounded-2xl shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const OverOns = () => {
  return (
    <div className="pt-32 pb-24 space-y-24">
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl font-serif">Ons Verhaal</h1>
            <p className="text-gray-600 leading-relaxed">
              Glow & Go is in 2019 opgericht in Rotterdam met een duidelijke visie: kwalitatieve schoonheidsbehandelingen toegankelijk maken in een luxe, ontspannen omgeving. Wat begon als een passie voor huidverzorging is uitgegroeid tot een toonaangevende salon waar persoonlijke aandacht en duurzaamheid centraal staan.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-pink/20 rounded-full flex items-center justify-center shrink-0">
                  <Flower className="text-brand-gold w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-1">Missie</h3>
                  <p className="text-gray-500 text-sm">Elke klant laten stralen door professionele schoonheidsbehandelingen in een ontspannen en luxe omgeving.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-brand-pink/20 rounded-full flex items-center justify-center shrink-0">
                  <Flower className="text-brand-gold w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-1">Visie</h3>
                  <p className="text-gray-500 text-sm">Dé toonaangevende schoonheidssalon van Rotterdam worden, bekend om onze kwaliteit en duurzame aanpak.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop" 
              alt="Team at work" 
              className="rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="font-serif text-2xl text-brand-gold italic">"Kwaliteit & Warmte"</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-serif text-center mb-16">Onze Kernwaarden</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Kwaliteit', desc: 'Uitsluitend de beste behandelingen en producten.' },
              { title: 'Zelfvertrouwen', desc: 'Wij helpen je om de beste versie van jezelf te zijn.' },
              { title: 'Duurzaamheid', desc: '100% veganistisch en cruelty-free producten.' },
              { title: 'Warmte', desc: 'Een persoonlijke en gastvrije benadering.' },
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl text-center space-y-4 shadow-sm">
                <Flower className="w-8 h-8 text-brand-gold mx-auto" />
                <h3 className="font-serif text-xl">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Diensten = () => {
  const services = [
    { title: 'Gezichtsbehandelingen', desc: 'Diepgaande reiniging en verzorging voor een stralende huid.', icon: '✨' },
    { title: 'Waxen', desc: 'Effectieve en zachte ontharing voor een zijdezachte huid.', icon: '🌿' },
    { title: 'Wenkbrauw & Wimper', desc: 'Perfect gevormde wenkbrauwen en een sprekende oogopslag.', icon: '👁️' },
    { title: 'Gelnagels', desc: 'Prachtige, duurzame nagels in de mooiste kleuren.', icon: '💅' },
    { title: 'Massages', desc: 'Ultieme ontspanning voor lichaam en geest.', icon: '💆' },
    { title: 'Huidverzorging', desc: 'Professionele producten voor thuisgebruik.', icon: '🧴' },
  ];

  return (
    <div className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <h1 className="text-5xl font-serif">Onze Diensten</h1>
          <p className="text-gray-500">
            Ontdek ons uitgebreide aanbod aan schoonheidsbehandelingen. Wij werken uitsluitend met 100% veganistische en cruelty-free producten.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group p-10 border border-brand-pink/20 rounded-3xl hover:bg-brand-pink/5 transition-colors space-y-6">
              <span className="text-4xl block">{service.icon}</span>
              <h3 className="font-serif text-2xl">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              <div className="pt-4">
                <Link to="/boeken" className="text-brand-gold text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                  Boek nu <Flower size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Prijslijst = () => {
  const prices = [
    { category: 'Gezicht', items: [
      { name: 'Basis Reiniging', price: '€45' },
      { name: 'Glow Facial', price: '€65' },
      { name: 'Anti-Aging Treatment', price: '€85' },
    ]},
    { category: 'Nagels', items: [
      { name: 'Gelnagels Nieuwe Set', price: '€55' },
      { name: 'Gelnagels Opvullen', price: '€40' },
      { name: 'Manicure Deluxe', price: '€35' },
    ]},
    { category: 'Ogen', items: [
      { name: 'Wenkbrauwen Epileren', price: '€15' },
      { name: 'Wimpers Verven', price: '€20' },
      { name: 'Lash Lift', price: '€50' },
    ]},
    { category: 'Massages', items: [
      { name: 'Ontspanningsmassage (30 min)', price: '€35' },
      { name: 'Ontspanningsmassage (60 min)', price: '€60' },
      { name: 'Hot Stone Massage', price: '€70' },
    ]},
  ];

  return (
    <div className="pt-32 pb-24">
      <section className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-20">Prijslijst</h1>
        <div className="space-y-16">
          {prices.map((cat, idx) => (
            <div key={idx} className="space-y-6">
              <h2 className="text-2xl font-serif text-brand-gold border-b border-brand-pink/20 pb-2">{cat.category}</h2>
              <div className="space-y-4">
                {cat.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-end gap-4">
                    <span className="text-gray-700 font-medium">{item.name}</span>
                    <div className="flex-1 border-b border-dotted border-gray-300 mb-1" />
                    <span className="font-serif text-lg">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-20 text-center bg-stone-50 p-8 rounded-2xl">
          <p className="text-sm text-gray-500 italic mb-6">
            Alle prijzen zijn inclusief BTW. Wij werken uitsluitend met veganistische producten.
          </p>
          <Link to="/boeken" className="inline-block bg-brand-gold text-white px-8 py-3 rounded-full uppercase tracking-widest text-xs font-bold">
            Boek direct
          </Link>
        </div>
      </section>
    </div>
  );
};

const Boeken = () => {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-5xl mx-auto px-4 text-center space-y-12">
        <h1 className="text-5xl font-serif">Online Boeken</h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Kies je gewenste behandeling en tijdstip via ons eenvoudige boekingssysteem. We kijken ernaar uit je te verwelkomen in onze salon!
        </p>
        
        <div className="bg-white border border-brand-pink/20 rounded-[2rem] p-12 shadow-xl min-h-[600px] flex flex-col items-center justify-center">
          <div className="space-y-6">
            <div className="w-20 h-20 bg-brand-pink/10 rounded-full flex items-center justify-center mx-auto">
              <Flower className="text-brand-gold w-10 h-10" />
            </div>
            <h2 className="text-2xl font-serif">Treatwell Boekingssysteem</h2>
            <p className="text-sm text-gray-500 italic">
              [Hier wordt de Treatwell widget geïntegreerd]
            </p>
            <a 
              href="https://www.treatwell.nl" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block gold-gradient text-white px-12 py-4 rounded-full uppercase tracking-widest text-sm font-bold shadow-lg"
            >
              Boek jouw behandeling nu
            </a>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full">
            <div className="space-y-2">
              <span className="text-brand-gold font-bold text-xs uppercase tracking-widest">Stap 1</span>
              <p className="text-sm text-gray-600">Selecteer je behandeling uit de lijst.</p>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gold font-bold text-xs uppercase tracking-widest">Stap 2</span>
              <p className="text-sm text-gray-600">Kies een datum en tijdstip dat jou uitkomt.</p>
            </div>
            <div className="space-y-2">
              <span className="text-brand-gold font-bold text-xs uppercase tracking-widest">Stap 3</span>
              <p className="text-sm text-gray-600">Bevestig je boeking en ontvang een herinnering.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Blog = () => {
  const posts = [
    { title: '5 Tips voor een Stralende Huid', date: '12 Maart 2026', category: 'Huidverzorging' },
    { title: 'Waarom Kiezen voor Vegan Beauty?', date: '5 Maart 2026', category: 'Lifestyle' },
    { title: 'Behind the Scenes bij Glow & Go', date: '28 Februari 2026', category: 'Salon' },
  ];

  return (
    <div className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-20">Glow Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {posts.map((post, idx) => (
            <article key={idx} className="space-y-6 group cursor-pointer">
              <div className="aspect-video bg-brand-pink/10 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-stone-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <Flower className="text-brand-gold/20 w-12 h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">{post.category}</span>
                <h3 className="text-2xl font-serif group-hover:text-brand-gold transition-colors">{post.title}</h3>
                <p className="text-xs text-gray-400">{post.date}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

const Cadeaubonnen = () => {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-4xl mx-auto px-4 text-center space-y-12">
        <h1 className="text-5xl font-serif">Geef een Glow Cadeau</h1>
        <p className="text-gray-600">
          Verras een vriend(in), familielid of collega met een moment van pure ontspanning. Onze cadeaubonnen zijn verkrijgbaar voor elk gewenst bedrag of specifieke behandeling.
        </p>
        
        <div className="bg-stone-50 rounded-[2rem] p-12 border border-brand-pink/20">
          <div className="max-w-md mx-auto space-y-8">
            <div className="border-2 border-brand-gold border-dashed p-8 rounded-xl bg-white">
              <Flower className="text-brand-gold w-8 h-8 mx-auto mb-4" />
              <h3 className="font-serif text-2xl mb-2">Glow & Go Cadeaubon</h3>
              <p className="text-xs text-gray-400 uppercase tracking-widest">Geldig voor alle behandelingen</p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-serif text-xl">Vraag direct aan</h4>
              <form className="space-y-4 text-left">
                <input type="text" placeholder="Naam" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-gold" />
                <input type="email" placeholder="E-mail" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-gold" />
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-gold bg-white">
                  <option>Bedrag (€25, €50, €100...)</option>
                  <option>Specifieke Behandeling</option>
                </select>
                <button className="w-full bg-brand-gold text-white py-4 rounded-xl uppercase tracking-widest text-sm font-bold shadow-md">
                  Aanvraag Verzenden
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="pt-12 text-gray-500 text-sm">
          <p>Ook voor zakelijke cadeaubonnen voor medewerkers kun je bij ons terecht. Neem contact op voor de mogelijkheden.</p>
        </div>
      </section>
    </div>
  );
};

const Contact = () => {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-serif text-center mb-20">Contact</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif">Stuur ons een bericht</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Naam" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-gold" />
                  <input type="email" placeholder="E-mail" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-gold" />
                </div>
                <textarea placeholder="Bericht" rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-gold" />
                <button className="bg-brand-gold text-white px-12 py-4 rounded-xl uppercase tracking-widest text-sm font-bold shadow-md">
                  Verzenden
                </button>
              </form>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-serif text-xl">Adres</h3>
                <p className="text-gray-600 text-sm">
                  Rozenlaan 14<br />
                  3021 AB Rotterdam
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xl">Contactgegevens</h3>
                <p className="text-gray-600 text-sm">
                  010 – 123 45 67<br />
                  info@glowandgo.nl
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="aspect-square bg-stone-100 rounded-3xl overflow-hidden shadow-lg border border-brand-pink/20 relative">
              {/* Google Maps Embed Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                <div>
                  <MapPin className="text-brand-gold w-12 h-12 mx-auto mb-4" />
                  <p className="text-gray-500 italic">Google Maps Integratie<br />Rozenlaan 14, Rotterdam</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center gap-8">
              <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-brand-gold transition-colors">
                <Instagram size={20} /> <span className="text-sm font-bold uppercase tracking-widest">Instagram</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-brand-gold transition-colors">
                <Facebook size={20} /> <span className="text-sm font-bold uppercase tracking-widest">Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Main App Component ---

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <AnnouncementBanner />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/over-ons" element={<OverOns />} />
            <Route path="/diensten" element={<Diensten />} />
            <Route path="/prijslijst" element={<Prijslijst />} />
            <Route path="/boeken" element={<Boeken />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/cadeaubonnen" element={<Cadeaubonnen />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
