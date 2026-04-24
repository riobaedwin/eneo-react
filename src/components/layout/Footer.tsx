export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <div>
                <h2 className="font-bold text-xl text-white leading-none">
                  ENEO CAPITAL
                </h2>
                <p className="text-[10px] uppercase tracking-wider text-emerald-500">
                  Limited
                </p>
              </div>
            </div>
            <p className="max-w-md mb-6 leading-relaxed">
              Founded in 2021, Eneo Capital Limited has quickly grown to manage over 94 properties across the region, providing innovative financial solutions for property owners.
            </p>
            <div className="text-sm">
              <p>© {new Date().getFullYear()} Eneo Capital Limited. All rights reserved.</p>
              <p className="mt-1">Designed for professional excellence in property management.</p>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-emerald-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">Services</a></li>
              <li><a href="#team" className="hover:text-emerald-500 transition-colors">Meet the Team</a></li>
              <li><a href="#contact" className="hover:text-emerald-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Our Services</h3>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-emerald-500 cursor-default transition-colors text-xs">Rent Collection</li>
              <li className="hover:text-emerald-500 cursor-default transition-colors text-xs">Monthly Advances</li>
              <li className="hover:text-emerald-500 cursor-default transition-colors text-xs">Medical Advances</li>
              <li className="hover:text-emerald-500 cursor-default transition-colors text-xs">School Fees Loans</li>
              <li className="hover:text-emerald-500 cursor-default transition-colors text-xs">Property Maintenance</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 text-center text-xs">
          <p>Eneo Capital Limited - Kangemi, Nairobi, Kenya. Next to Equity Bank Kangemi.</p>
        </div>
      </div>
    </footer>
  );
}