import React, { useState } from 'react';
import { 
  Shield, 
  CheckCircle2, 
  Sparkles, 
  MapPin, 
  Phone, 
  Clock, 
  ExternalLink,
  Globe,
  Instagram,
  Menu,
  ChevronRight
} from 'lucide-react';

export default function DesktopLayout() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    selectedPackage: 'G&G Auto Detail (Signature)'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#141313] text-[#e5e2e1] min-h-screen font-sans selection:bg-[#c8c6c7] selection:text-black">
      
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 glass-nav">
        <div className="flex justify-between items-center px-margin-safe py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <img 
              alt="G&G Auto Detailing Logo" 
              className="h-10 w-auto" 
              src="https://lh3.googleusercontent.com/aida/AP1WRLssNjDDq__k1zruG8KlMSdYbDcZNe0xRYSlnVZk-f6xWH1oU--ll4L7PkMpTY0DdPV0D9e0V-I1BJRzj7fBqAykAvXjg5DvpCFWbzONEu8OW-OLleBXZwcZE_2C9BmBNnt7sZm2br_sahiItKlxE8v364etJyMKvkLkb90LayoPisyEbkgHK8rik_OLBDbGKu6Urr57bbV3g3CnO11g0Y4lb3OPxxpCHBIJj_qB9Wxfkg-nxvX7F8Q6T5rM"
            />
            <span className="font-display-lg text-[24px] tracking-tighter text-on-surface uppercase font-bold">
              G&G AUTO DETAILING
            </span>
          </div>
          <div className="hidden md:flex gap-10 items-center">
            <button 
              onClick={() => scrollToSection('services')}
              className="text-on-surface-variant font-medium hover:text-tertiary transition-colors duration-300 cursor-pointer bg-transparent border-0"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('enhancements')}
              className="text-on-surface-variant font-medium hover:text-tertiary transition-colors duration-300 cursor-pointer bg-transparent border-0"
            >
              Enhancements
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-on-surface-variant font-medium hover:text-tertiary transition-colors duration-300 cursor-pointer bg-transparent border-0"
            >
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="metallic-silver font-label-sm text-label-sm px-6 py-3 rounded-none cursor-pointer active:scale-95 transition-transform font-bold tracking-widest uppercase"
            >
              BOOK NOW
            </button>
          </div>
          <div className="md:hidden">
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-primary bg-transparent border-0 cursor-pointer flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-primary cursor-pointer">menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center scale-105 opacity-60" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMNXd6JmxxfjqcQrRQm0IOP2traaslx2dEj5BhMrDGj_iIfS8GsKxjVUTJtt7aDPsUNoFry83s3RVmognSbZwII3YmtNStg3bzieIsfCqTaEf4Z1mvYLMoQ1Z87vzy70tJzKn7Tnrxg_zuFuRE82PGVpsb-9pzSviWss3KCKtA_TwgktNHxoFbsVD91QMProj7ofcEMiwUJuOA3jvO0sNxhHbQ1GHRD7q9ZybbU8Otovv_9SH_K42pOKVazzT1hXxvCPcTi9S5N3RG')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#141313] via-[#141313]/45 to-transparent"></div>
        </div>
        
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-5 h-5 text-[#b4c5ff] animate-pulse" />
              <span className="font-mono text-xs tracking-[0.3em] text-[#b4c5ff] uppercase font-semibold">
                Master Craftsmen of Shine
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-[80px] leading-[1.05] mb-8 text-[#e5e2e1] uppercase font-bold tracking-tight">
              Leave the <br /> <span className="text-[#c8c6c7] italic">details</span> to us!
            </h1>
            <p className="text-[#c7c6ca] mb-12 max-w-xl text-lg leading-relaxed">
              Experience the pinnacle of automotive care. Our hyper-finish methodology ensures your vehicle returns to the showroom floor state, every single time.
            </p>
            <div className="flex flex-wrap gap-6">
              <button 
                onClick={() => scrollToSection('services')}
                className="metallic-silver font-mono text-xs px-10 py-5 rounded-none font-bold tracking-widest uppercase hover:opacity-90 transition-opacity"
              >
                VIEW SERVICES
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border border-[#919094] font-mono text-xs px-10 py-5 rounded-none font-bold tracking-widest uppercase text-white hover:bg-white/5 transition-colors"
              >
                OUR GALLERY
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 right-12 hidden lg:block">
          <div className="flex flex-col items-end gap-2 text-right">
            <span className="font-mono text-[10px] text-[#b4c5ff] opacity-50 uppercase tracking-widest">Precision Rating</span>
            <span className="font-display text-[48px] text-[#c8c6c7] leading-none font-bold">99.9%</span>
            <span className="text-[#c7c6ca] text-sm">Finishing Excellence</span>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto" id="services">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-bold text-white uppercase mb-4 tracking-tight">
              Service Packages
            </h2>
            <p className="text-[#c7c6ca] text-base leading-relaxed">
              Our tiered precision levels are designed to cater to every vehicle's specific needs, from maintaining perfection to complete restoration.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[#b4c5ff] font-mono text-xs tracking-wider">
            <CheckCircle2 className="w-5 h-5 text-[#b4c5ff]" />
            <span className="font-semibold uppercase">CERTIFIED DETAILING SPECIALISTS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Card 01 - Basic Hand Wash */}
          <div className="md:col-span-4 obsidian-gradient inner-glow p-10 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5">
            <div>
              <span className="font-mono text-[11px] text-brand-blue tracking-widest mb-6 block uppercase font-semibold">
                01 / MAINTENANCE
              </span>
              <h3 className="font-display text-2xl text-white mb-6 uppercase font-bold">
                Basic Hand Wash
              </h3>
              <ul className="space-y-4 mb-10 text-[#c7c6ca] text-sm">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Exterior hand washed
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Tires dressed
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Wheels cleaned
                </li>
              </ul>
            </div>
            <div className="mt-auto border-t border-white/5 pt-6">
              <p className="font-mono text-xs text-[#919094] mb-1 uppercase tracking-wider">Starting at</p>
              <p className="font-mono text-4xl font-bold text-white">$40</p>
            </div>
          </div>

          {/* Card 02 - Deluxe Hand Wash */}
          <div className="md:col-span-4 obsidian-gradient inner-glow p-10 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5">
            <div>
              <span className="font-mono text-[11px] text-brand-blue tracking-widest mb-6 block uppercase font-semibold">
                02 / INTERIOR + EXTERIOR
              </span>
              <h3 className="font-display text-2xl text-white mb-6 uppercase font-bold">
                Deluxe Hand Wash
              </h3>
              <ul className="space-y-4 mb-10 text-[#c7c6ca] text-sm">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  All Basic features
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Interior vacuumed
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Windows cleaned
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Light interior cleaning
                </li>
              </ul>
            </div>
            <div className="mt-auto border-t border-white/5 pt-6">
              <p className="font-mono text-xs text-[#919094] mb-1 uppercase tracking-wider">Starting at</p>
              <p className="font-mono text-4xl font-bold text-white">$65</p>
            </div>
          </div>

          {/* Card 03 - Wash & Wax */}
          <div className="md:col-span-4 obsidian-gradient inner-glow p-10 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5">
            <div>
              <span className="font-mono text-[11px] text-brand-blue tracking-widest mb-6 block uppercase font-semibold">
                03 / PROTECTION
              </span>
              <h3 className="font-display text-2xl text-white mb-6 uppercase font-bold">
                Wash & Wax
              </h3>
              <ul className="space-y-4 mb-10 text-[#c7c6ca] text-sm">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Exterior hand washed
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Clay bar treatment
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#c8c6c7]" />
                  Aqua wax (nanoCARE)
                </li>
              </ul>
            </div>
            <div className="mt-auto border-t border-white/5 pt-6">
              <p className="font-mono text-xs text-[#919094] mb-1 uppercase tracking-wider">Starting at</p>
              <p className="font-mono text-4xl font-bold text-white">$120</p>
            </div>
          </div>

          {/* Card 04 - Deluxe Interior Detail */}
          <div className="md:col-span-5 obsidian-gradient inner-glow p-10 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5">
            <div>
              <span className="font-mono text-[11px] text-brand-blue tracking-widest mb-6 block uppercase font-semibold">
                04 / DEEP CLEANSE
              </span>
              <h3 className="font-display text-3xl text-white mb-6 uppercase font-bold tracking-tight">
                Deluxe Interior Detail
              </h3>
              <p className="text-[#c7c6ca] text-sm mb-8 leading-relaxed">
                A comprehensive overhaul of your vehicle's sanctuary. We remove the deepest contaminants from upholstery, carpets, and cracks.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-[#e5e2e1] text-xs font-medium">
                <li className="flex items-center gap-2.5 border border-[#222] bg-[#141313]/60 p-3 rounded">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  Deep Steam Clean
                </li>
                <li className="flex items-center gap-2.5 border border-[#222] bg-[#141313]/60 p-3 rounded">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  Stain Removal
                </li>
                <li className="flex items-center gap-2.5 border border-[#222] bg-[#141313]/60 p-3 rounded">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  Odor Neutralization
                </li>
                <li className="flex items-center gap-2.5 border border-[#222] bg-[#141313]/60 p-3 rounded">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  Leather Rejuvenation
                </li>
              </ul>
            </div>
            <div className="mt-auto border-t border-white/5 pt-6 flex items-baseline gap-4">
              <p className="font-mono text-4xl font-bold text-white">$300</p>
              <span className="font-mono text-[10px] tracking-wider text-[#919094] uppercase font-bold">
                FIXED RATE (SMALL)
              </span>
            </div>
          </div>

          {/* Card 05 - G&G Auto Detail Signature */}
          <div className="md:col-span-7 bg-[#282727] p-10 sm:p-12 flex flex-col justify-between border-t-4 border-[#b4c5ff] relative overflow-hidden group">
            <div className="absolute right-12 top-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none hidden md:block">
              <Shield className="w-[200px] h-[200px] text-white" strokeWidth={1} />
            </div>
            
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <span className="font-mono text-[11px] bg-[#b4c5ff] text-black px-3 py-1.5 font-bold tracking-wider uppercase rounded-none select-none">
                  MOST POPULAR
                </span>
                <span className="font-mono text-xs text-[#b4c5ff] font-medium tracking-wider">
                  05 / THE ULTIMATE EXPERIENCE
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-[32px] text-white mb-6 uppercase tracking-tight font-extrabold">
                G&G AUTO DETAIL SIGNATURE
              </h3>
              <p className="text-gray-300 mb-10 max-w-xl text-base leading-relaxed">
                The absolute standard in detailing. A meticulous 50-point inspection and restoration process that covers every square millimeter of your asset.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5 mb-12 text-gray-200 text-sm font-medium">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  3-Step Wax & Clay Bar
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  Engine Bay Degreasing
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  Full Interior Detail
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#b4c5ff] shrink-0" />
                  Tires & Wheels Dressed
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-8 mt-auto">
              <div>
                <p className="font-mono text-xs text-gray-400 mb-2 uppercase tracking-widest">Investment Starts At</p>
                <p className="font-display text-5xl sm:text-6xl text-[#b4c5ff] font-bold leading-none">$400</p>
              </div>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-[#c8c6c7] hover:bg-white text-black font-mono text-xs px-10 py-4.5 rounded-none font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer border-0"
              >
                SECURE EXPERIENCE
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Enhancements / Additional Services */}
      <section className="bg-[#0e0e0e] py-24 border-y border-white/5" id="enhancements">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-mono text-xs text-[#b4c5ff] tracking-[0.3em] uppercase mb-4 block font-semibold">
              Refinement Menu
            </span>
            <h2 className="font-display text-4xl font-bold text-white uppercase mb-6 tracking-tight">
              The Enhancements
            </h2>
            <div className="w-20 h-1 bg-[#b4c5ff] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-16">
            
            {/* Column 1 */}
            <div className="space-y-8">
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Headlight Restoration</h4>
                  <p className="text-xs text-[#919094]">Crystal clear visibility restoration</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$50/ea</span>
              </div>
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Engine Clean & Degrease</h4>
                  <p className="text-xs text-[#919094]">Light build-up removal</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$80+</span>
              </div>
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Leather Conditioning</h4>
                  <p className="text-xs text-[#919094]">Premium hydration per row</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$40</span>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-8">
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Aquapel Treatment</h4>
                  <p className="text-xs text-[#919094]">Hydrophobic glass coating</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$35</span>
              </div>
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Odor Control Fogger</h4>
                  <p className="text-xs text-[#919094]">Full interior de-scenting</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$25</span>
              </div>
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">UV Sealant</h4>
                  <p className="text-xs text-[#919094]">Finish protective coating</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$20</span>
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-8">
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Deep Wheel Clean</h4>
                  <p className="text-xs text-[#919094]">Brake dust removal</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$30</span>
              </div>
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Insect Removal</h4>
                  <p className="text-xs text-[#919094]">Safe front-end cleaning</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$20</span>
              </div>
              <div className="flex justify-between items-start border-b border-white/5 pb-6">
                <div>
                  <h4 className="font-mono font-bold text-base text-white uppercase mb-1">Metallic Paint Surcharge</h4>
                  <p className="text-xs text-[#919094]">Specialized polish care</p>
                </div>
                <span className="font-mono text-sm text-[#b4c5ff] font-bold">$60</span>
              </div>
            </div>

          </div>

          <div className="mt-20 p-8 obsidian-gradient border border-white/10 text-center max-w-2xl mx-auto rounded">
            <p className="text-[#c7c6ca] italic text-sm leading-relaxed">
              Heavy oxidation, excessive soil, or pet hair requires a custom estimate. Please consult with our lead technician upon arrival.
            </p>
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto" id="contact">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
          
          <div className="space-y-12">
            <div>
              <h2 className="font-display text-4xl font-bold text-white uppercase mb-8 tracking-tight">
                Visit Our Studio
              </h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-[#b4c5ff] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-xs text-white uppercase tracking-wider font-bold mb-1">Address</p>
                    <p className="text-[#c7c6ca] text-sm">10650 SE 180th Place<br />Renton, WA 98055</p>
                    <p className="text-[#b4c5ff] text-xs font-semibold mt-1.5">(Benson center across Fred Meyer)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-[#b4c5ff] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-xs text-white uppercase tracking-wider font-bold mb-1">Phone</p>
                    <p className="text-[#c7c6ca] text-base font-semibold hover:text-[#b4c5ff] transition-colors">
                      <a href="tel:4252286909">(425) 228-6909</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-[#b4c5ff] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-xs text-white uppercase tracking-wider font-bold mb-1">Operating Hours</p>
                    <p className="text-[#c7c6ca] text-sm">Mon-Fri: 8:00am - 6:00pm</p>
                    <p className="text-[#c7c6ca] text-sm">Saturday: 8:00am - 5:00pm</p>
                    <p className="text-[#c7c6ca] text-sm">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="obsidian-gradient p-10 border border-white/5 rounded">
              <h3 className="font-mono text-base text-white uppercase tracking-widest font-bold mb-6 pb-3 border-b border-white/5">
                Schedule Inquiry
              </h3>
              
              {submitted ? (
                <div className="text-[#b4c5ff] bg-[#b4c5ff]/5 border border-[#b4c5ff]/20 p-6 text-center rounded space-y-2 font-mono text-xs">
                  <p className="font-bold uppercase tracking-widest text-[#c8c6c7]">Inquiry Received!</p>
                  <p className="text-[#c7c6ca] leading-relaxed">Thank you, {formData.name}. G&G Auto Detailing's representative will call you at {formData.phone} shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <input 
                      required
                      type="text" 
                      placeholder="Your Name"
                      className="w-full bg-transparent border-0 border-b border-white/10 focus:border-[#b4c5ff] focus:ring-0 px-0 py-3 text-white transition-colors placeholder:text-[#919094]/50 outline-none"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <input 
                      required
                      type="email" 
                      placeholder="Email Address"
                      className="w-full bg-transparent border-0 border-b border-white/10 focus:border-[#b4c5ff] focus:ring-0 px-0 py-3 text-white transition-colors placeholder:text-[#919094]/50 outline-none"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <input 
                      required
                      type="tel" 
                      placeholder="Phone Number"
                      className="w-full bg-transparent border-0 border-b border-white/10 focus:border-[#b4c5ff] focus:ring-0 px-0 py-3 text-white transition-colors placeholder:text-[#919094]/50 outline-none"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <select 
                      className="w-full bg-transparent border-0 border-b border-white/10 focus:border-[#b4c5ff] focus:ring-0 px-0 py-3 text-white transition-colors outline-none"
                      value={formData.selectedPackage}
                      onChange={e => setFormData({ ...formData, selectedPackage: e.target.value })}
                    >
                      <option className="bg-[#141313]" value="G&G Auto Detail (Signature)">G&G Auto Detail (Signature)</option>
                      <option className="bg-[#141313]" value="Deluxe Interior Detail">Deluxe Interior Detail</option>
                      <option className="bg-[#141313]" value="Wash & Wax">Wash & Wax</option>
                      <option className="bg-[#141313]" value="Basic Hand Wash">Basic Hand Wash</option>
                      <option className="bg-[#141313]" value="Deluxe Hand Wash">Deluxe Hand Wash</option>
                    </select>
                  </div>
                  <button 
                    type="submit"
                    className="w-full metallic-silver font-mono text-xs py-4 uppercase font-bold tracking-[0.2em] mt-4 hover:opacity-95 transition-opacity"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Grayscale Map Layout mimicking screenshot */}
          <div className="h-[600px] md:h-full min-h-[500px] relative overflow-hidden border border-white/10 group rounded-lg">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2700.342114748118!2d-122.1963!3d47.4421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54905d40909c0001%3A0x6e9f90f6c77f0a6!2s10650%20SE%20180th%20Pl%2C%20Renton%2C%20WA%2098055!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            <div className="absolute bottom-6 right-6 z-10">
              <a 
                href="https://maps.app.goo.gl/BymD4Lgntu6JJLEM8" 
                target="_blank" 
                rel="noreferrer"
                className="metallic-silver font-mono text-[10px] px-4 py-2 rounded-none font-bold tracking-widest uppercase flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open in Maps
              </a>
            </div>
            <div className="absolute inset-0 pointer-events-none border-[20px] border-[#141313] rounded-lg"></div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0e0e0e] py-24 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 px-6 md:px-12 w-full max-w-7xl mx-auto">
          
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <img 
                alt="Logo" 
                className="h-8 w-auto" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLssNjDDq__k1zruG8KlMSdYbDcZNe0xRYSlnVZk-f6xWH1oU--ll4L7PkMpTY0DdPV0D9e0V-I1BJRzj7fBqAykAvXjg5DvpCFWbzONEu8OW-OLleBXZwcZE_2C9BmBNnt7sZm2br_sahiItKlxE8v364etJyMKvkLkb90LayoPisyEbkgHK8rik_OLBDbGKu6Urr57bbV3g3CnO11g0Y4lb3OPxxpCHBIJj_qB9Wxfkg-nxvX7F8Q6T5rM"
              />
              <span className="font-display text-[#c8c6c7] text-[20px] font-extrabold uppercase tracking-tighter">
                G&G AUTO DETAILING
              </span>
            </div>
            <p className="text-[#919094] text-sm max-w-xs leading-relaxed">
              The Northwest's premier destination for high-end automotive aesthetics and preservation. Excellence in every stroke.
            </p>
            <div className="flex gap-4">
              <a href="#services" className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-on-surface-variant hover:text-[#b4c5ff] hover:border-[#b4c5ff] transition-all duration-300">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#services" className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-on-surface-variant hover:text-[#b4c5ff] hover:border-[#b4c5ff] transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h5 className="font-mono text-xs text-[#c1c7cf] uppercase mb-6 tracking-widest font-bold">Explore</h5>
            <ul className="space-y-4 text-[#919094] text-sm font-medium">
              <li><button onClick={() => scrollToSection('services')} className="hover:text-[#b4c5ff] transition-all">Services</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-[#b4c5ff] transition-all">Gallery</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-[#b4c5ff] transition-all">About Us</button></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h5 className="font-mono text-xs text-[#c1c7cf] uppercase mb-6 tracking-widest font-bold">Support</h5>
            <ul className="space-y-4 text-[#919094] text-sm font-medium">
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-[#b4c5ff] transition-all">Contact</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-[#b4c5ff] transition-all">Privacy Policy</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-[#b4c5ff] transition-all">Terms of Service</button></li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col justify-between items-start md:items-end gap-8">
            <div className="md:text-right">
              <p className="font-mono text-xs text-[#c1c7cf] uppercase mb-2 tracking-widest font-bold">Ready to shine?</p>
              <p className="font-display text-[#c8c6c7] text-2xl font-bold">
                <a href="tel:4252286909">(425) 228-6909</a>
              </p>
            </div>
            <p className="font-body-md text-[#919094] text-[12px] opacity-60">
              © 2024 G&G AUTO DETAILING. ALL RIGHTS RESERVED.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
