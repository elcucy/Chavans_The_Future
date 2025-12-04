import React from 'react';

const cards = [
  {
    title: 'AI & Intelligence',
    subtitle: 'Model dev · MLOps · AI apps',
    icon: 'fa-brain' // Using a generic icon class, assuming FontAwesome is available
  },
  {
    title: 'Infrastructure',
    subtitle: 'Cloud & hybrid architecture',
    icon: 'fa-server'
  },
  {
    title: 'Security',
    subtitle: 'SOC · GRC · Incident response',
    icon: 'fa-shield-alt'
  },
  {
    title: 'Services',
    subtitle: 'Consulting · Professional · Managed',
    icon: 'fa-briefcase'
  },
  {
    title: 'Resources',
    subtitle: 'Case studies · Webinars',
    icon: 'fa-book-open'
  }
];

export const Hero: React.FC = () => {
  return (
    <div id="home" className="relative pt-20">
      {/* Hero Content Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
            alt="Starry Background"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/60 to-slate-900/90"></div>
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center pb-32">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Empowering Digital Evolution—<br />
            <span className="text-white">One Intelligent Solution at a Time.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-200 mb-10 max-w-3xl font-light leading-relaxed">
            We architect, build, and manage secure cloud and AI platforms that accelerate business outcomes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#solutions"
              className="px-8 py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-900 transition-all text-center shadow-lg hover:shadow-xl border border-transparent"
            >
              Discover Our Solutions
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-all text-center backdrop-blur-sm"
            >
              Talk to an Expert
            </a>
          </div>
        </div>

        {/* Floating Cards Section */}
        <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-20 hidden lg:block">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-5 gap-4">
               {cards.map((card, index) => (
                 <div key={index} className="bg-white p-6 rounded-lg shadow-xl border border-slate-100 hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">
                   <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-brand-600 transition-colors">{card.title}</h3>
                   <p className="text-xs text-slate-500 font-medium">{card.subtitle}</p>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </section>
      
      {/* Mobile/Tablet Cards Section (Non-floating) */}
      <div className="lg:hidden bg-white py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-slate-100">
              <h3 className="font-bold text-slate-900 text-lg mb-1">{card.title}</h3>
              <p className="text-sm text-slate-500">{card.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Spacer for desktop to account for floating cards */}
      <div className="hidden lg:block h-24 bg-white"></div>
    </div>
  );
};