export default function Services() {
  return (
    <section className="relative py-32 bg-neutral-50 overflow-hidden">
  {/* Brutalist Background Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-neutral-900 opacity-5"></div>
    <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-neutral-900 opacity-5"></div>
  </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    {/* Section Header */}
    <div className="max-w-3xl mb-20">
      <div className="inline-block px-6 py-2 bg-neutral-900 text-white text-sm font-bold tracking-wider mb-6">
        OUR SERVICES
      </div>
      <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-neutral-900 leading-none mb-6 tracking-tight">
        REDEFINING
        <br />
        <span className="text-neutral-400">REAL ESTATE</span>
      </h2>
      <p className="text-xl text-neutral-600 leading-relaxed font-light">
        We bring architectural integrity and radical transparency to every transaction. 
        No fluff, no games—just honest service backed by deep expertise.
      </p>
    </div>

    {/* Services Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
      {/* Service 1 - Curated Portfolio */}
      <div className="group relative bg-white border-4 border-neutral-900 hover:border-neutral-600 transition-all duration-300">
        <div className="aspect-[4/3] overflow-hidden relative">
          <img 
            src="https://picsum.photos/seed/concrete-realty-service-1/800/600" 
            alt="Modern urban architecture showcasing contemporary property portfolio"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-neutral-900 opacity-20 group-hover:opacity-0 transition-opacity duration-300"></div>
        </div>
        <div className="p-8 lg:p-10">
          <div className="w-16 h-16 bg-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-700 transition-colors duration-300">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-2xl lg:text-3xl font-black text-neutral-900 mb-4 tracking-tight">
            CURATED PORTFOLIO
          </h3>
          <p className="text-neutral-600 leading-relaxed text-lg font-light mb-6">
            Handpicked contemporary urban properties that celebrate bold architecture. 
            Every listing meets our strict standards for design integrity and structural excellence.
          </p>
          <div className="flex items-center text-neutral-900 font-bold group-hover:translate-x-2 transition-transform duration-300">
            <span className="mr-2">EXPLORE PROPERTIES</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Service 2 - Expert Agents */}
      <div className="group relative bg-white border-4 border-neutral-900 hover:border-neutral-600 transition-all duration-300">
        <div className="aspect-[4/3] overflow-hidden relative">
          <img 
            src="https://picsum.photos/seed/concrete-realty-service-2/800/600" 
            alt="Professional real estate agents specializing in modern architecture"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-neutral-900 opacity-20 group-hover:opacity-0 transition-opacity duration-300"></div>
        </div>
        <div className="p-8 lg:p-10">
          <div className="w-16 h-16 bg-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-700 transition-colors duration-300">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-2xl lg:text-3xl font-black text-neutral-900 mb-4 tracking-tight">
            EXPERT AGENTS
          </h3>
          <p className="text-neutral-600 leading-relaxed text-lg font-light mb-6">
            Our team speaks the language of modern architecture. They understand spatial flow, 
            material authenticity, and the value of uncompromising design vision.
          </p>
          <div className="flex items-center text-neutral-900 font-bold group-hover:translate-x-2 transition-transform duration-300">
            <span className="mr-2">MEET THE TEAM</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Service 3 - Transparent Pricing */}
      <div className="group relative bg-white border-4 border-neutral-900 hover:border-neutral-600 transition-all duration-300">
        <div className="aspect-[4/3] overflow-hidden relative">
          <img 
            src="https://picsum.photos/seed/concrete-realty-service-3/800/600" 
            alt="Clear and transparent pricing documentation for real estate transactions"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-neutral-900 opacity-20 group-hover:opacity-0 transition-opacity duration-300"></div>
        </div>
        <div className="p-8 lg:p-10">
          <div className="w-16 h-16 bg-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-700 transition-colors duration-300">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl lg:text-3xl font-black text-neutral-900 mb-4 tracking-tight">
            TRANSPARENT PRICING
          </h3>
          <p className="text-neutral-600 leading-relaxed text-lg font-light mb-6">
            No hidden fees, no surprise charges, no fine print games. We believe in radical 
            honesty—every cost is laid bare from day one. Simple, straightforward, respectful.
          </p>
          <div className="flex items-center text-neutral-900 font-bold group-hover:translate-x-2 transition-transform duration-300">
            <span className="mr-2">VIEW PRICING</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Service 4 - Virtual Tours */}
      <div className="group relative bg-white border-4 border-neutral-900 hover:border-neutral-600 transition-all duration-300">
        <div className="aspect-[4/3] overflow-hidden relative">
          <img 
            src="https://picsum.photos/seed/concrete-realty-service-4/800/600" 
            alt="Immersive virtual tours and detailed property documentation"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-neutral-900 opacity-20 group-hover:opacity-0 transition-opacity duration-300"></div>
        </div>
        <div className="p-8 lg:p-10">
          <div className="w-16 h-16 bg-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-700 transition-colors duration-300">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-2xl lg:text-3xl font-black text-neutral-900 mb-4 tracking-tight">
            VIRTUAL TOURS
          </h3>
          <p className="text-neutral-600 leading-relaxed text-lg font-light mb-6">
            Immersive 3D walkthroughs, detailed floor plans, and comprehensive documentation. 
            Experience every property remotely with the same depth as an in-person visit.
          </p>
          <div className="flex items-center text-neutral-900 font-bold group-hover:translate-x-2 transition-transform duration-300">
            <span className="mr-2">START TOUR</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="mt-20 text-center">
      <div className="inline-block border-4 border-neutral-900 bg-white p-12 max-w-2xl">
        <h3 className="text-3xl font-black text-neutral-900 mb-4 tracking-tight">
          READY TO FIND YOUR SPACE?
        </h3>
        <p className="text-neutral-600 text-lg mb-8 font-light">
          Let's talk about what you're looking for. No pressure, no sales pitch—just honest conversation.
        </p>
        <button className="bg-neutral-900 text-white px-10 py-4 font-bold text-lg hover:bg-neutral-700 transition-colors duration-300 border-4 border-neutral-900 hover:border-neutral-700">
          SCHEDULE CONSULTATION
        </button>
      </div>
    </div>
  </div>
</section>
  );
}