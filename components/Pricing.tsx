export default function Pricing() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-24 px-4 overflow-hidden">
  {/* Brutalist Background Elements */}
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-0 left-0 w-96 h-96 bg-gray-900 transform -rotate-12 -translate-x-32 -translate-y-32"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-900 transform rotate-12 translate-x-32 translate-y-32"></div>
  </div>

  {/* Concrete Texture Overlay */}
  <div className="absolute inset-0 opacity-[0.02]" style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'repeat'
  }}></div>

  <div className="max-w-7xl mx-auto relative z-10">
    {/* Header Section */}
    <div className="text-center mb-20">
      <div className="inline-block mb-6">
        <div className="bg-gray-900 text-white px-6 py-2 font-mono text-sm tracking-wider transform -rotate-1 shadow-lg">
          INVESTMENT OPPORTUNITY
        </div>
      </div>
      
      <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight leading-none">
        BUILD YOUR
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-700 via-gray-900 to-gray-700 mt-2">
          PORTFOLIO
        </span>
      </h2>
      
      <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
        Access exclusive modern properties and expert guidance for just <span className="font-bold text-gray-900">$29</span>
      </p>
    </div>

    {/* Pricing Card */}
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-none shadow-2xl overflow-hidden border-8 border-gray-900 transform hover:scale-[1.02] transition-transform duration-300">
        {/* Price Header */}
        <div className="bg-gray-900 text-white p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full transform translate-x-32 -translate-y-32"></div>
          <div className="relative z-10">
            <div className="flex items-baseline justify-center mb-4">
              <span className="text-7xl font-black tracking-tighter">$29</span>
              <span className="text-2xl font-light ml-3 text-gray-300">ONE-TIME</span>
            </div>
            <p className="text-center text-gray-300 text-lg font-light tracking-wide">
              LIFETIME ACCESS • NO RECURRING FEES
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="p-12 bg-gradient-to-br from-white to-gray-50">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Feature 1 */}
            <div className="flex items-start space-x-4 group">
              <div className="flex-shrink-0 w-12 h-12 bg-gray-900 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Curated Portfolio Access</h3>
                <p className="text-gray-600 leading-relaxed">Browse our exclusive collection of contemporary urban properties handpicked for modern living</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start space-x-4 group">
              <div className="flex-shrink-0 w-12 h-12 bg-gray-900 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Expert Architecture Specialists</h3>
                <p className="text-gray-600 leading-relaxed">Work with agents who understand modern design and architectural significance</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start space-x-4 group">
              <div className="flex-shrink-0 w-12 h-12 bg-gray-900 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Transparent Pricing Process</h3>
                <p className="text-gray-600 leading-relaxed">No hidden fees, no surprises—straightforward pricing and honest communication throughout</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-start space-x-4 group">
              <div className="flex-shrink-0 w-12 h-12 bg-gray-900 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Virtual Tours & Documentation</h3>
                <p className="text-gray-600 leading-relaxed">Comprehensive property walkthroughs and detailed documentation at your fingertips</p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="flex items-start space-x-4 group">
              <div className="flex-shrink-0 w-12 h-12 bg-gray-900 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Exclusive Off-Market Listings</h3>
                <p className="text-gray-600 leading-relaxed">First access to properties before they hit the public market—your competitive advantage</p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="flex items-start space-x-4 group">
              <div className="flex-shrink-0 w-12 h-12 bg-gray-900 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Investment Property Analysis</h3>
                <p className="text-gray-600 leading-relaxed">Professional consultation and ROI analysis to make informed investment decisions</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="border-t-4 border-gray-900 pt-12">
            <button 
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=c8626b1e-05fc-4baa-ac79-820813385377'}
              className="w-full bg-gray-900 text-white px-8 py-6 font-black text-xl tracking-wider hover:bg-gray-800 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center">
                START BUILDING YOUR PORTFOLIO — $29
                <svg className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transform -skew-x-12 group-hover:translate-x-full transition-all duration-700"></div>
            </button>
            
            <div className="mt-8 text-center">
              <p className="text-gray-500 text-sm font-mono tracking-wide">
                ✓ SECURE PAYMENT • ✓ INSTANT ACCESS • ✓ NO SUBSCRIPTION
              </p>
            </div>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="bg-gray-900 px-12 py-6">
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400 text-sm font-mono">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>SECURE CHECKOUT</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span>INSTANT ACCESS</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
              </svg>
              <span>ONE-TIME PAYMENT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="mt-12 text-center">
        <p className="text-gray-400 text-sm font-mono tracking-wider">
          JOIN 500+ INVESTORS WHO TRUST CONCRETE REALTY
        </p>
      </div>
    </div>
  </div>
</section>
  );
}