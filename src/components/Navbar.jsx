const WHATSAPP_URL = "https://wa.me/962XXXXXXXXX";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between h-[72px] w-full">
      {/* Left side brand text */}
      <div className="flex-1 flex justify-start">
        <span className="text-xl md:text-[22px] font-semibold tracking-tight text-slate-900">
          Horizon Courts
        </span>
      </div>

      {/* Center nav links */}
      <div className="hidden lg:flex items-center space-x-1.5 bg-gray-100/80 p-1.5 rounded-full">
        <a href="#" className="px-5 py-2 rounded-full bg-white text-[15px] font-medium text-slate-900 shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all">
          About Us
        </a>
        <a href="#" className="px-5 py-2 rounded-full text-[15px] font-medium text-slate-500 hover:text-slate-900 hover:bg-gray-200/50 transition-colors">
          Services
        </a>
        <a href="#" className="px-5 py-2 rounded-full text-[15px] font-medium text-slate-500 hover:text-slate-900 hover:bg-gray-200/50 transition-colors">
          Coaches
        </a>
        <a href="#" className="px-5 py-2 rounded-full text-[15px] font-medium text-slate-500 hover:text-slate-900 hover:bg-gray-200/50 transition-colors">
          Events
        </a>
        <a href="#" className="px-5 py-2 rounded-full text-[15px] font-medium text-slate-500 hover:text-slate-900 hover:bg-gray-200/50 transition-colors">
          Contacts
        </a>
      </div>

      {/* Right side button */}
      <div className="flex-1 flex justify-end">
        <a 
          href={WHATSAPP_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center space-x-1.5 bg-[#111111] text-white px-5 md:px-6 py-2.5 md:py-[11px] rounded-full text-[15px] font-medium hover:bg-black transition-colors"
        >
          <span>Contact us</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </a>
      </div>
    </nav>
  );
}
