import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate?: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [activeConsultingCategory, setActiveConsultingCategory] = useState<string | null>('EDGE');

  // Close dropdown when clicking outside (optional simple implementation)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('nav')) {
        setActiveTab(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const navItems = [
    { name: 'Services', hasDropdown: true },
    { name: 'AI', hasDropdown: true },
    { name: 'Intelligent Infrastructure', hasDropdown: true },
    { name: 'Security', hasDropdown: true },
    { name: 'Resources', hasDropdown: true },
    { name: 'Pricing', hasDropdown: true },
  ];

  const handleNavClick = (name: string) => {
    if (name === 'Services') {
      setActiveTab(activeTab === 'Services' ? null : 'Services');
    } else {
      setActiveTab(null);
    }
  };

  const handleLinkClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(null); // Close menu
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(page);
    }
  };

  // Data for the Services Mega Menu
  const consultingServices = [
    { 
      id: 'EDGE', 
      label: 'EDGE', 
      subItems: [
        { label: 'Edge assessment & user profiling', page: 'edge-assessment' },
        { label: 'Edge Infra and Device strategy', page: 'home' }, // Placeholders
        { label: 'AI at the edge', page: 'home' } // Placeholders
      ] 
    },
    { id: 'APP_AGENTS', label: 'APP & AGENTS', subItems: [] },
    { id: 'DATA_AI', label: 'DATA & AI', subItems: [] },
    { id: 'INFRASTRUCTURE', label: 'INFRASTRUCTURE', subItems: [] },
    { id: 'SECURITY', label: 'SECURITY', subItems: [] },
  ];

  const professionalServices = [
    'APPS & AGENTS',
    'DATA & AI',
    'INFRASTRUCTURE',
    'SECURITY',
    'MARKETPLACE',
  ];

  return (
    <nav className="fixed w-full z-50 bg-white border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center flex-shrink-0 cursor-pointer" 
            onClick={(e) => handleLinkClick('home', e)}
          >
            <span className="text-2xl font-black tracking-widest text-black uppercase">
              CHAVANS
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden xl:flex space-x-8 h-full items-center">
            {navItems.map((item) => (
              <div key={item.name} className="relative h-full flex items-center">
                <button
                  onClick={() => handleNavClick(item.name)}
                  className={`group flex items-center text-sm font-semibold transition-colors focus:outline-none h-full border-b-2 ${
                    activeTab === item.name ? 'border-black text-black' : 'border-transparent text-gray-700 hover:text-black'
                  }`}
                >
                  {item.name}
                  {item.hasDropdown && (
                    <i className={`fas fa-chevron-down ml-1.5 text-[10px] transition-transform ${
                      activeTab === item.name ? 'rotate-180 text-black' : 'text-gray-400 group-hover:text-black'
                    }`}></i>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden xl:flex items-center">
            <a
              href="#contact"
              className="px-6 py-2.5 bg-black text-white text-sm font-bold rounded-lg hover:bg-gray-800 transition-all shadow-sm"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-black focus:outline-none"
            >
              <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu for Services */}
      {activeTab === 'Services' && (
        <div className="hidden xl:block absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-xl animate-fade-in-up origin-top">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-12 gap-8">
              
              {/* Column 1: Consulting Services */}
              <div className="col-span-4 border-r border-gray-100 pr-8">
                <h3 className="text-lg font-bold text-black mb-6">Consulting Services</h3>
                <div className="space-y-1">
                  {consultingServices.map((service) => (
                    <div key={service.id} className="group">
                      <button
                        onClick={() => setActiveConsultingCategory(activeConsultingCategory === service.id ? null : service.id)}
                        className={`w-full flex justify-between items-center py-2.5 text-sm font-bold uppercase tracking-wide hover:text-brand-600 transition-colors ${
                          activeConsultingCategory === service.id ? 'text-black' : 'text-gray-800'
                        }`}
                      >
                        {service.label}
                        <i className={`fas fa-chevron-right text-[10px] transition-transform ${
                          activeConsultingCategory === service.id ? 'rotate-90 text-black' : 'text-gray-400'
                        }`}></i>
                      </button>
                      
                      {/* Expanded Content */}
                      {activeConsultingCategory === service.id && service.subItems.length > 0 && (
                        <div className="pl-4 pb-4 space-y-3 mt-1 border-l-2 border-gray-100 ml-1">
                          {service.subItems.map((sub, idx) => (
                            <a 
                              key={idx} 
                              href="#"
                              onClick={(e) => handleLinkClick(sub.page, e)} 
                              className="block text-gray-500 hover:text-brand-600 text-sm font-medium transition-colors"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: Professional Services */}
              <div className="col-span-4 border-r border-gray-100 px-8">
                <h3 className="text-lg font-bold text-black mb-6">Professional Services</h3>
                <div className="space-y-1">
                  {professionalServices.map((item, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="flex justify-between items-center py-3 text-sm font-bold text-gray-800 uppercase tracking-wide hover:text-brand-600 group transition-colors"
                    >
                      {item}
                      <i className="fas fa-chevron-right text-[10px] text-gray-400 group-hover:text-brand-600 group-hover:translate-x-1 transition-all"></i>
                    </a>
                  ))}
                </div>
              </div>

              {/* Column 3: Managed Services */}
              <div className="col-span-4 pl-8">
                <h3 className="text-lg font-bold text-black mb-6">Managed Services</h3>
                <div className="space-y-3">
                   <a href="#" className="block text-gray-500 hover:text-brand-600 text-base font-medium transition-colors">
                     Infrastructure
                   </a>
                </div>
                
                {/* Need help box (from screenshot bottom) */}
                <div className="mt-12 pt-8 border-t border-gray-100">
                   <p className="text-gray-500 text-sm mb-4">Need help selecting a service?</p>
                   <a href="#contact" className="inline-flex items-center px-5 py-2.5 bg-black text-white text-sm font-bold rounded hover:bg-gray-800 transition-colors">
                     Talk to an Expert
                   </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-4 mt-4">
            {navItems.map((item) => (
              <div key={item.name}>
                <button
                  onClick={() => item.name === 'Services' ? handleNavClick(item.name) : setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between text-base font-medium text-gray-800 hover:text-brand-600 border-b border-gray-50 pb-2"
                >
                  {item.name}
                  {item.hasDropdown && <i className="fas fa-chevron-down text-xs text-gray-400"></i>}
                </button>
                {/* Simplified Mobile Logic for Submenu */}
                {item.name === 'Services' && activeTab === 'Services' && (
                  <div className="pl-4 py-2 bg-gray-50 mt-1 rounded text-sm space-y-2">
                     <p className="font-bold text-gray-900 mt-2">Consulting</p>
                     <div className="pl-2 border-l border-gray-200 space-y-1">
                        <a href="#" onClick={(e) => handleLinkClick('edge-assessment', e)} className="block text-gray-600 py-1">Edge Assessment</a>
                        <p className="text-gray-600 py-1">Edge Infra...</p>
                        <p className="text-gray-600 py-1">AI at edge...</p>
                        <p className="text-gray-600 py-1">App & Agents</p>
                     </div>
                     <p className="font-bold text-gray-900 mt-2">Professional</p>
                     <p className="font-bold text-gray-900 mt-2">Managed</p>
                  </div>
                )}
              </div>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 w-full text-center px-6 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};