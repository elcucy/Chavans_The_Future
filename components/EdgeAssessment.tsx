import React from 'react';

export const EdgeAssessment: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-20 font-sans animate-fade-in-up">
      {/* Header / Hero */}
      <section className="bg-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Edge Assessment & User Profiling
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Most enterprises start discussing Edge devices and infra without clarity on where Edge is actually needed. 
            We identify which workloads make sense locally, which stay in cloud, and what user interaction patterns drive those decisions.
          </p>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-brand-50 border-l-4 border-brand-500 p-8 rounded-r-lg shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Why It Matters</h2>
            <p className="text-slate-700 text-lg leading-relaxed">
              Edge only creates value when the business actually needs local execution. If user behavior, latency tolerance, business impact, and domain need are not understood — organizations over-invest in Edge devices and infra with low return. 
              <span className="font-semibold block mt-4 text-brand-700">Accurate profiling prevents waste and ensures Edge investment is aligned to real value.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Our Proven Process */}
      <section className="py-16 bg-slate-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Our Proven Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Step 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 bg-brand-100 text-brand-600 font-bold px-4 py-2 rounded-bl-2xl text-sm">Step 1</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Discovery & Baseline</h3>
              <p className="text-slate-600 mb-4">
                We start by mapping your edge sites, hardware, connectivity, and latency. Then, we establish a performance baseline to measure readiness and uncover improvement opportunities.
              </p>
              <div className="text-sm font-semibold text-brand-600 bg-brand-50 inline-block px-3 py-1 rounded-full">
                Outcome: Complete visibility into edge maturity.
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 bg-brand-100 text-brand-600 font-bold px-4 py-2 rounded-bl-2xl text-sm">Step 2</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Readiness Assessment</h3>
              <p className="text-slate-600 mb-4">
                Next, we evaluate your infrastructure’s capabilities and its ability to integrate with cloud systems. We identify bottlenecks and performance gaps impacting scalability.
              </p>
              <div className="text-sm font-semibold text-brand-600 bg-brand-50 inline-block px-3 py-1 rounded-full">
                Outcome: Readiness score & modernization plan.
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 bg-brand-100 text-brand-600 font-bold px-4 py-2 rounded-bl-2xl text-sm">Step 3</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">User Profiling & Experience Mapping</h3>
              <p className="text-slate-600 mb-4">
                We analyze how users, devices, and systems interact within your edge environment. We define latency, data flow, and performance needs through detailed personas.
              </p>
              <div className="text-sm font-semibold text-brand-600 bg-brand-50 inline-block px-3 py-1 rounded-full">
                Outcome: Actionable insights on workload placement.
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 bg-brand-100 text-brand-600 font-bold px-4 py-2 rounded-bl-2xl text-sm">Step 4</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Edge Strategy Blueprint</h3>
              <p className="text-slate-600 mb-4">
                Finally, we design a tailored roadmap that includes architecture, technology stack, governance, deployment phases, KPIs, and benchmarks.
              </p>
              <div className="text-sm font-semibold text-brand-600 bg-brand-50 inline-block px-3 py-1 rounded-full">
                Outcome: AI-ready blueprint for scalable expansion.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What You Get & Who It's For */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <i className="fas fa-gift text-brand-500 mr-3"></i> What You Get
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              A clear baseline on where Edge makes sense in your business, what your users actually need, and which workloads should stay cloud vs move to Edge. You also receive a practical rollout roadmap with ownership clarity, execution next steps and the confidence to start Edge investment without guesswork.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <i className="fas fa-users text-brand-500 mr-3"></i> Who It’s For
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Enterprises who are exploring or planning Edge adoption and need clarity before committing to Edge infra spend. This is for teams who want to validate real business need, understand user demand, select the right workloads, and make early Edge decisions based on facts instead of assumptions.
            </p>
          </div>

        </div>
      </section>

      {/* Area Focus Table */}
      <section className="py-16 bg-slate-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Focus Areas</h2>
          <div className="bg-white rounded-xl shadow overflow-hidden border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Area</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Focus</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">Edge Domain Fit</td>
                  <td className="px-6 py-4 text-sm text-slate-600">Which business functions realistically benefit from edge</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">User Profiling & Behaviors</td>
                  <td className="px-6 py-4 text-sm text-slate-600">How users interact, latency tolerance, usage patterns</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">Workload Placement Decisions</td>
                  <td className="px-6 py-4 text-sm text-slate-600">What runs at edge vs near edge vs cloud</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">Infra & Cost Feasibility</td>
                  <td className="px-6 py-4 text-sm text-slate-600">Device class, connectivity posture, financial viability</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">Roadmap & Execution Handover</td>
                  <td className="px-6 py-4 text-sm text-slate-600">Rollout order, ownership clarity and next execution steps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TAD Flow */}
      <section className="py-12 bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">Architecture / Deployment TAD</h3>
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm md:text-base font-medium text-slate-800">
            <span className="bg-slate-100 px-4 py-2 rounded-full border border-slate-200">User Behavior</span>
            <i className="fas fa-arrow-right text-brand-400"></i>
            <span className="bg-slate-100 px-4 py-2 rounded-full border border-slate-200">Workload Placement</span>
            <i className="fas fa-arrow-right text-brand-400"></i>
            <span className="bg-slate-100 px-4 py-2 rounded-full border border-slate-200">ROI / Readiness</span>
            <i className="fas fa-arrow-right text-brand-400"></i>
            <span className="bg-slate-100 px-4 py-2 rounded-full border border-slate-200">Roadmap</span>
            <i className="fas fa-arrow-right text-brand-400"></i>
            <span className="bg-slate-100 px-4 py-2 rounded-full border border-slate-200">Execution Handover</span>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-slate-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-10 text-center">Case Studies / References</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <a href="https://cloud.google.com/distributed-cloud/edge" target="_blank" rel="noreferrer" className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors group">
              <div className="flex items-center mb-4">
                <i className="fab fa-google text-2xl mr-3"></i>
                <h4 className="font-bold">Google Distributed Cloud Edge</h4>
              </div>
              <p className="text-slate-400 text-sm mb-4">Examples of distributed execution models, local processing patterns and hybrid placement design.</p>
              <span className="text-brand-400 text-sm font-semibold group-hover:underline">Read More &rarr;</span>
            </a>

            <a href="https://aws.amazon.com/iot/" target="_blank" rel="noreferrer" className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors group">
              <div className="flex items-center mb-4">
                <i className="fab fa-aws text-2xl mr-3"></i>
                <h4 className="font-bold">AWS IoT / Edge Patterns</h4>
              </div>
              <p className="text-slate-400 text-sm mb-4">Proven IoT + Edge activation structures showing where Edge brings real operational value.</p>
              <span className="text-brand-400 text-sm font-semibold group-hover:underline">Read More &rarr;</span>
            </a>

            <a href="https://www.nvidia.com/en-us/edge-computing/" target="_blank" rel="noreferrer" className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors group">
              <div className="flex items-center mb-4">
                <i className="fas fa-microchip text-2xl mr-3"></i>
                <h4 className="font-bold">NVIDIA Edge AI Patterns</h4>
              </div>
              <p className="text-slate-400 text-sm mb-4">Practical Edge AI acceleration patterns for latency bound inference and AI local execution.</p>
              <span className="text-brand-400 text-sm font-semibold group-hover:underline">Read More &rarr;</span>
            </a>

          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 bg-brand-600 text-white px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Edge Deployment Journey</h2>
        <p className="text-xl text-brand-100 mb-10 max-w-2xl mx-auto">
          Begin your Edge planning and activation with clarity, value alignment and proven execution steps.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" className="bg-white text-brand-600 px-8 py-3 rounded-lg font-bold hover:bg-brand-50 transition-colors">
                Contact Us
            </a>
            <div className="px-8 py-3 rounded-lg font-bold border border-white/30 bg-brand-700">
                Explore: Edge Infra & Device Strategy
            </div>
        </div>
      </section>
    </div>
  );
};