import React, { useState } from 'react';
import { 
  Shield, 
  Check, 
  Clock, 
  MapPin, 
  Phone, 
  Sparkles, 
  ChevronDown, 
  Menu,
  X,
  Share2,
  Camera,
  CheckCircle2,
  ExternalLink,
  Globe,
  Instagram
} from 'lucide-react';

export default function MobileLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterPhone, setNewsletterPhone] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [selectedVehicleType, setSelectedVehicleType] = useState<'small' | 'suv' | 'large'>('small');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#141313] text-[#e5e2e1] min-h-screen font-sans flex flex-col items-center selection:bg-[#c8c6c7] selection:text-black">
      {/* MOBILE CONTAINER */}
      <div className="w-full max-w-md bg-[#141313] border-x border-white/5 min-h-screen flex flex-col justify-between shadow-2xl relative">
        
        {/* HEADER */}
        <header className="flex justify-between items-center px-6 py-5 border-b border-white/5 bg-[#141313]/90 sticky top-0 z-50 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <img 
              alt="G&G Auto Detailing Logo" 
              className="h-8 w-auto" 
              src="https://lh3.googleusercontent.com/aida/AP1WRLssNjDDq__k1zruG8KlMSdYbDcZNe0xRYSlnVZk-f6xWH1oU--ll4L7PkMpTY0DdPV0D9e0V-I1BJRzj7fBqAykAvXjg5DvpCFWbzONEu8OW-OLleBXZwcZE_2C9BmBNnt7sZm2br_sahiItKlxE8v364etJyMKvkLkb90LayoPisyEbkgHK8rik_OLBDbGKu6Urr57bbV3g3CnO11g0Y4lb3OPxxpCHBIJj_qB9Wxfkg-nxvX7F8Q6T5rM"
            />
            <span className="font-display font-extrabold text-sm tracking-wider text-white">G&G AUTO DETAILING</span>
          </div>
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white hover:text-[#b4c5ff] transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        {/* MOBILE SLIDE MENU */}
        {menuOpen && (
          <div className="absolute top-[65px] left-0 right-0 bg-black/95 border-b border-white/10 py-8 px-6 flex flex-col gap-5 z-40 animate-fadeIn">
            <button onClick={() => scrollToSection('services-mobile')} className="text-white font-medium text-lg tracking-wide text-left">Service Packages</button>
            <button onClick={() => scrollToSection('enhancements-mobile')} className="text-white font-medium text-lg tracking-wide text-left">Enhancements</button>
            <button onClick={() => scrollToSection('locate-mobile')} className="text-white font-medium text-lg tracking-wide text-left">Locate Studio</button>
            <button 
              onClick={() => scrollToSection('locate-mobile')}
              className="bg-[#c8c6c7] text-black text-center py-3 font-mono text-xs uppercase tracking-widest font-bold mt-4"
            >
              BOOK APPOINTMENT
            </button>
          </div>
        )}

        {/* HERO SECTION */}
        <section className="relative pt-12 pb-20 px-6 text-center border-b border-white/5 flex flex-col items-center overflow-hidden">
          {/* Background image overlay */}
          <div className="absolute inset-0 z-0">
            <div 
              className="w-full h-full bg-cover bg-center opacity-25 filter brightness-50"
              style={{ 
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMNXd6JmxxfjqcQrRQm0IOP2traaslx2dEj5BhMrDGj_iIfS8GsKxjVUTJtt7aDPsUNoFry83s3RVmognSbZwII3YmtNStg3bzieIsfCqTaEf4Z1mvYLMoQ1Z87vzy70tJzKn7Tnrxg_zuFuRE82PGVpsb-9pzSviWss3KCKtA_TwgktNHxoFbsVD91QMProj7ofcEMiwUJuOA3jvO0sNxhHbQ1GHRD7q9ZybbU8Otovv_9SH_K42pOKVazzT1hXxvCPcTi9S5N3RG')` 
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#141313] via-transparent to-black/80"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center w-full max-w-sm">
            {/* Logo container */}
            <div className="w-24 h-24 mb-6 border border-white/10 rounded-xl overflow-hidden shadow-lg shadow-black bg-neutral-950/80 p-1 flex items-center justify-center">
              <img 
                src="https://lh3.googleusercontent.com/aida/AP1WRLssNjDDq__k1zruG8KlMSdYbDcZNe0xRYSlnVZk-f6xWH1oU--ll4L7PkMpTY0DdPV0D9e0V-I1BJRzj7fBqAykAvXjg5DvpCFWbzONEu8OW-OLleBXZwcZE_2C9BmBNnt7sZm2br_sahiItKlxE8v364etJyMKvkLkb90LayoPisyEbkgHK8rik_OLBDbGKu6Urr57bbV3g3CnO11g0Y4lb3OPxxpCHBIJj_qB9Wxfkg-nxvX7F8Q6T5rM" 
                alt="Logo G&G" 
                className="w-full h-full object-contain"
              />
            </div>

            <span className="font-mono text-[9px] tracking-[0.4em] text-[#b4c5ff] uppercase mb-2 block font-semibold">
              THE SELECTION
            </span>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white uppercase leading-none mb-4">
              PRECISION <br />
              <span className="text-[#c8c6c7] font-mono font-semibold text-2xl italic">HYPER-FINISH.</span>
            </h1>

            <p className="text-xs text-[#c7c6ca] leading-relaxed mb-8 max-w-xs px-2">
              Leave the details to us! Professional automotive restoration for the most discerning drivers.
            </p>

            <div className="flex flex-col gap-3 w-full px-4">
              <button 
                onClick={() => scrollToSection('locate-mobile')}
                className="metallic-silver hover:opacity-90 py-4 font-mono text-xs uppercase tracking-widest font-bold transition-all"
              >
                BOOK APPOINTMENT
              </button>
              <button 
                onClick={() => scrollToSection('services-mobile')}
                className="border border-white/10 hover:bg-white/5 py-4 text-white font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2"
              >
                VIEW SERVICES
                <ChevronDown className="w-4 h-4 text-[#919094]" />
              </button>
            </div>
          </div>
        </section>

        {/* SERVICE PACKAGES */}
        <section id="services-mobile" className="py-16 px-6 bg-[#141313] border-b border-white/5">
          <span className="font-mono text-[9px] tracking-[0.3em] text-[#919094] uppercase block text-center mb-1 font-semibold">
            THE SELECTION
          </span>
          <h2 className="font-display text-2xl font-bold text-center text-white uppercase mb-10 tracking-tight">
            SERVICE PACKAGES
          </h2>

          {/* VEHICLE SIZE SELECTOR INTERACTIVE TAB */}
          <div className="bg-[#201f1f] p-1 rounded-lg border border-white/5 mb-8 grid grid-cols-3 text-center">
            <button 
              onClick={() => setSelectedVehicleType('small')}
              className={`py-2 text-[10px] font-mono uppercase tracking-widest rounded transition-all ${selectedVehicleType === 'small' ? 'bg-[#c8c6c7] text-black font-bold' : 'text-[#919094]'}`}
            >
              SMALL
            </button>
            <button 
              onClick={() => setSelectedVehicleType('suv')}
              className={`py-2 text-[10px] font-mono uppercase tracking-widest rounded transition-all ${selectedVehicleType === 'suv' ? 'bg-[#c8c6c7] text-black font-bold' : 'text-[#919094]'}`}
            >
              SUV
            </button>
            <button 
              onClick={() => setSelectedVehicleType('large')}
              className={`py-2 text-[10px] font-mono uppercase tracking-widest rounded transition-all ${selectedVehicleType === 'large' ? 'bg-[#c8c6c7] text-black font-bold' : 'text-[#919094]'}`}
            >
              L. SUV
            </button>
          </div>

          <div className="space-y-6">
            {/* 01 BASIC HAND WASH */}
            <div className="border border-white/5 bg-[#201f1f] rounded p-6">
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[9px] tracking-wider text-[#b4c5ff] uppercase font-bold">01 / MAINTENANCE</span>
                <span className="w-6 h-6 rounded bg-black/40 text-[10px] font-mono text-white flex items-center justify-center font-bold">01</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white uppercase mb-4">BASIC HAND WASH</h3>
              <ul className="space-y-2.5 text-xs text-[#c7c6ca] mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Exterior hand washed
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Tires dressed
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Wheels cleaned
                </li>
              </ul>
              
              <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                <span className="font-mono text-xs uppercase tracking-wider text-[#919094]">PRICE</span>
                <span className="font-mono font-bold text-xl text-white">
                  {selectedVehicleType === 'small' && '$40'}
                  {selectedVehicleType === 'suv' && '$50'}
                  {selectedVehicleType === 'large' && '$60'}
                </span>
              </div>
            </div>

            {/* 02 DELUXE HAND WASH */}
            <div className="border border-white/5 bg-[#201f1f] rounded p-6">
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[9px] tracking-wider text-[#b4c5ff] uppercase font-bold">02 / INTERIOR + EXTERIOR</span>
                <span className="w-6 h-6 rounded bg-black/40 text-[10px] font-mono text-white flex items-center justify-center font-bold">02</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white uppercase mb-4">DELUXE HAND WASH</h3>
              <ul className="space-y-2.5 text-xs text-[#c7c6ca] mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> All Basic features
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Interior vacuumed
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Windows cleaned
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Light interior cleaning
                </li>
              </ul>
              
              <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                <span className="font-mono text-xs uppercase tracking-wider text-[#919094]">PRICE</span>
                <span className="font-mono font-bold text-xl text-white">
                  {selectedVehicleType === 'small' && '$65'}
                  {selectedVehicleType === 'suv' && '$75'}
                  {selectedVehicleType === 'large' && '$85'}
                </span>
              </div>
            </div>

            {/* 03 WASH & WAX */}
            <div className="border border-white/5 bg-[#201f1f] rounded p-6">
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[9px] tracking-wider text-[#b4c5ff] uppercase font-bold">03 / PROTECTION</span>
                <span className="w-6 h-6 rounded bg-black/40 text-[10px] font-mono text-white flex items-center justify-center font-bold">03</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white uppercase mb-4">WASH & WAX</h3>
              <ul className="space-y-2.5 text-xs text-[#c7c6ca] mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Exterior hand washed
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Clay bar treatment
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" /> Aqua wax (nanoCARE)
                </li>
              </ul>
              
              <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                <span className="font-mono text-xs uppercase tracking-wider text-[#919094]">PRICE</span>
                <span className="font-mono font-bold text-xl text-white">
                  {selectedVehicleType === 'small' && '$120'}
                  {selectedVehicleType === 'suv' && '$140'}
                  {selectedVehicleType === 'large' && '$160'}
                </span>
              </div>
            </div>

            {/* 04 DELUXE INTERIOR */}
            <div className="border border-white/5 bg-[#201f1f] rounded p-6">
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[9px] tracking-wider text-[#b4c5ff] uppercase font-bold">04 / DEEP CLEANSE</span>
                <span className="w-6 h-6 rounded bg-black/40 text-[10px] font-mono text-white flex items-center justify-center font-bold">04</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white uppercase mb-2">DELUXE INTERIOR DETAIL</h3>
              <p className="text-xs text-[#919094] mb-4">Deep cleansing overhaul of your car's complete interior sanctuary.</p>
              
              <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                <span className="font-mono text-xs uppercase tracking-wider text-[#919094]">PRICE</span>
                <span className="font-mono font-bold text-xl text-white">
                  {selectedVehicleType === 'small' && '$300'}
                  {selectedVehicleType === 'suv' && '$340'}
                  {selectedVehicleType === 'large' && '$380'}
                </span>
              </div>
            </div>

            {/* 05 ULTIMATE SIGNATURE */}
            <div className="border-2 border-[#b4c5ff] bg-gradient-to-b from-[#1b1c20] to-[#141313] rounded p-6 relative">
              <div className="absolute top-0 right-0 bg-[#b4c5ff] text-black font-mono text-[8px] tracking-widest font-bold px-3 py-1 uppercase">
                MOST POPULAR
              </div>

              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[9px] tracking-wider text-[#b4c5ff] uppercase font-bold">05 / THE ULTIMATE EXPERIENCE</span>
                <span className="text-xs font-mono text-white font-bold">05</span>
              </div>

              <h3 className="font-display text-xl font-extrabold text-white uppercase mb-2">G&G SIGNATURE EXPERIENCE</h3>
              
              <p className="text-xs text-[#c7c6ca] leading-relaxed mb-6">
                Our supreme standard detailing service covering every single detail, interior & exterior, including clay bar treatment, engine bay degrease & sealant protection.
              </p>

              <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[10px] text-white/90 mb-6 font-semibold">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" />
                  Engine Detail
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" />
                  3-Step Carnauba Wax
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" />
                  Clay Bar Restore
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#b4c5ff] shrink-0" />
                  Wheel Cleanse
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#919094] block">Investment Starts At</span>
                  <span className="font-mono font-bold text-2xl text-[#b4c5ff]">
                    {selectedVehicleType === 'small' && '$400'}
                    {selectedVehicleType === 'suv' && '$450'}
                    {selectedVehicleType === 'large' && '$500'}
                  </span>
                </div>
                <button 
                  onClick={() => scrollToSection('locate-mobile')}
                  className="bg-[#c8c6c7] text-[#141313] font-mono text-[10px] font-bold px-4 py-2.5 uppercase tracking-wider"
                >
                  SECURE SIGNATURE
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ENHANCEMENTS SECTION */}
        <section id="enhancements-mobile" className="py-16 px-6 bg-[#201f1f] border-b border-white/5">
          <h2 className="font-display text-2xl font-bold text-center text-white uppercase mb-2 tracking-tight">
            ENHANCEMENTS
          </h2>
          <div className="w-12 h-[3px] bg-[#b4c5ff] mx-auto mb-10"></div>

          <div className="grid grid-cols-1 gap-4">
            {/* ITEM 1 */}
            <div className="bg-[#141313] p-5 rounded border border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="font-mono font-bold text-white uppercase text-sm tracking-wide">HEADLIGHT RESTORATION</h4>
                <p className="text-[11px] text-[#919094] mt-1">
                  Restore clarity and safety to faded or yellowed lenses.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
                <span className="font-mono text-[10px] text-[#b4c5ff] uppercase font-bold">ADD-ON RATE</span>
                <span className="font-mono font-bold text-white text-sm">$50/ea</span>
              </div>
            </div>

            {/* ITEM 2 */}
            <div className="bg-[#141313] p-5 rounded border border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="font-mono font-bold text-white uppercase text-sm tracking-wide">LEATHER CONDITIONING</h4>
                <p className="text-[11px] text-[#919094] mt-1">
                  Nourish and preserve premium leather surfaces.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
                <span className="font-mono text-[10px] text-[#b4c5ff] uppercase font-bold">ADD-ON RATE</span>
                <span className="font-mono font-bold text-white text-sm">$40</span>
              </div>
            </div>

            {/* ITEM 3 */}
            <div className="bg-[#141313] p-5 rounded border border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="font-mono font-bold text-white uppercase text-sm tracking-wide">ENGINE CLEAN & DEGREASE</h4>
                <p className="text-[11px] text-[#919094] mt-1">
                  Clean and shine complete engine compartment safely.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
                <span className="font-mono text-[10px] text-[#b4c5ff] uppercase font-bold">ADD-ON RATE</span>
                <span className="font-mono font-bold text-white text-sm">$80+</span>
              </div>
            </div>
          </div>
        </section>

        {/* LOCATE THE STUDIO */}
        <section id="locate-mobile" className="py-16 px-6 bg-[#141313]">
          <h2 className="font-display text-2xl font-bold text-center text-white uppercase mb-8 tracking-tight">
            LOCATE THE STUDIO
          </h2>

          <div className="space-y-5 mb-8">
            <div className="flex gap-3 items-start">
              <MapPin className="w-5 h-5 text-[#b4c5ff] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[9px] tracking-wider text-[#919094] uppercase block font-semibold">ADDRESS</span>
                <p className="text-white text-xs font-semibold mt-0.5">10650 SE 180th Place</p>
                <p className="text-[#c7c6ca] text-[11px]">Renton, WA 98055</p>
                <span className="text-[10px] text-[#b4c5ff] font-medium block mt-1">(Benson center across Fred Meyer)</span>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <Clock className="w-5 h-5 text-[#b4c5ff] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[9px] tracking-wider text-[#919094] uppercase block font-semibold">OPERATING HOURS</span>
                <p className="text-[#c7c6ca] text-xs mt-0.5">
                  <span className="text-white font-medium">Mon-Fri:</span> 8:00 AM - 6:00 PM
                </p>
                <p className="text-[#c7c6ca] text-xs">
                  <span className="text-white font-medium">Saturday:</span> 8:00 AM - 5:00 PM
                </p>
                <p className="text-[#c7c6ca] text-xs">
                  <span className="text-white font-medium">Sunday:</span> Closed
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <Phone className="w-5 h-5 text-[#b4c5ff] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[9px] tracking-wider text-[#919094] uppercase block font-semibold">PHONE</span>
                <a href="tel:4252286909" className="text-white font-semibold text-xs hover:text-[#b4c5ff] transition-colors">
                  (425) 228-6909
                </a>
              </div>
            </div>
          </div>

          {/* Grayscale Map Container */}
          <div className="border border-white/5 bg-[#201f1f] h-40 rounded relative overflow-hidden flex items-center justify-center mb-4">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2700.342114748118!2d-122.1963!3d47.4421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54905d40909c0001%3A0x6e9f90f6c77f0a6!2s10650%20SE%20180th%20Pl%2C%20Renton%2C%20WA%2098055!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-[12px] border-[#141313]"></div>
          </div>

          <a 
            href="https://maps.app.goo.gl/BymD4Lgntu6JJLEM8"
            target="_blank"
            rel="noreferrer"
            className="w-full bg-[#201f1f] hover:bg-[#2c2b2b] text-white border border-white/5 py-3 text-xs uppercase font-mono tracking-widest font-bold flex items-center justify-center gap-2 transition-all rounded"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#919094]" />
            GET DIRECTIONS
          </a>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/5 bg-[#0e0e0e] p-6 text-[#919094] text-xs">
          <div className="flex flex-col items-center text-center gap-6 mb-8">
            <div className="font-display font-extrabold text-lg text-white tracking-widest">
              G&G AUTO DETAILING
            </div>
            <p className="text-[11px] text-[#c7c6ca] leading-relaxed max-w-xs">
              Northwest's premier destination for luxury automotive aesthetics, gloss restoration & ceramic detailing.
            </p>
            <div className="flex gap-4">
              <a href="#services-mobile" className="w-9 h-9 border border-white/5 rounded-full flex items-center justify-center text-[#919094] hover:text-white transition-all">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#services-mobile" className="w-9 h-9 border border-white/5 rounded-full flex items-center justify-center text-[#919094] hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="border-y border-white/5 py-6 my-6 grid grid-cols-2 gap-4 text-center">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[9px] text-white uppercase font-bold tracking-wider">NAVIGATION</span>
              <button onClick={() => scrollToSection('services-mobile')} className="hover:text-white">Services</button>
              <button onClick={() => scrollToSection('services-mobile')} className="hover:text-white">Gallery</button>
              <button onClick={() => scrollToSection('locate-mobile')} className="hover:text-white">About Us</button>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[9px] text-white uppercase font-bold tracking-wider">SUPPORT</span>
              <button onClick={() => scrollToSection('locate-mobile')} className="hover:text-white">Contact</button>
              <button onClick={() => scrollToSection('locate-mobile')} className="hover:text-white">Privacy Policy</button>
              <button onClick={() => scrollToSection('locate-mobile')} className="hover:text-white">Terms of Service</button>
            </div>
          </div>

          {/* Newsletter Subscribe */}
          <div className="bg-[#141313] border border-white/5 p-5 rounded-lg mb-8">
            <h4 className="font-mono text-[10px] text-white uppercase font-bold tracking-wider mb-2">NEWSLETTER</h4>
            <p className="text-[11px] text-[#919094] mb-4">Get seasonal maintenance tips and exclusive offers.</p>
            
            {newsletterSubscribed ? (
              <div className="text-[#b4c5ff] bg-[#b4c5ff]/5 border border-[#b4c5ff]/20 p-3 rounded text-center text-[11px] font-bold">
                SUBSCRIBED SUCCESSFULLY!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input 
                  type="email" 
                  required
                  placeholder="EMAIL ADDRESS"
                  className="w-full bg-transparent border border-white/10 py-2 px-3 text-[11px] text-white focus:outline-none focus:border-[#b4c5ff] uppercase font-mono tracking-wider placeholder:text-[#919094]/30"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                />
                <input 
                  type="tel" 
                  placeholder="PHONE NUMBER"
                  className="w-full bg-transparent border border-white/10 py-2 px-3 text-[11px] text-white focus:outline-none focus:border-[#b4c5ff] uppercase font-mono tracking-wider placeholder:text-[#919094]/30"
                  value={newsletterPhone}
                  onChange={e => setNewsletterPhone(e.target.value)}
                />
                <button 
                  type="submit"
                  className="w-full bg-[#c8c6c7] text-[#141313] font-mono font-bold py-2.5 text-[10px] tracking-widest uppercase hover:bg-white transition-colors"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>

          <div className="text-center space-y-4 text-[10px]">
            <p>© 2024 G&G AUTO DETAILING. ALL RIGHTS RESERVED.</p>
            <div className="flex justify-between items-center text-[#919094] uppercase tracking-widest border-t border-white/5 pt-4 font-mono">
              <span>DESIGNED FOR PERFORMANCE</span>
              <span className="text-white/40 font-bold">LEAVE DETAILS TO US</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
