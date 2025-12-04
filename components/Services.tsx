import React from 'react';
import { Service } from '../types';

const servicesData: Service[] = [
  {
    id: '1',
    title: 'AI & Intelligence',
    description: 'Advanced Model development, MLOps, and custom AI applications to automate and innovate.',
    icon: 'fa-brain',
  },
  {
    id: '2',
    title: 'Infrastructure',
    description: 'Robust Cloud & hybrid architecture solutions tailored for scalability and performance.',
    icon: 'fa-cloud',
  },
  {
    id: '3',
    title: 'Security',
    description: 'Comprehensive SOC, GRC, and Incident response services to protect your digital assets.',
    icon: 'fa-shield-alt',
  },
  {
    id: '4',
    title: 'Managed Services',
    description: 'End-to-end consulting, professional, and managed services for your IT ecosystem.',
    icon: 'fa-briefcase',
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-600 font-semibold tracking-wide uppercase text-sm mb-2">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Comprehensive Digital Solutions</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group p-8 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center mb-6 text-2xl group-hover:bg-brand-600 group-hover:text-white transition-colors">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};