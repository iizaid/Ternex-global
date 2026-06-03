import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="relative w-full rounded-[30px] md:rounded-[36px] overflow-hidden min-h-[620px] lg:min-h-[clamp(680px,78vh,860px)] flex flex-col justify-between">
      
      {/* Background Image using Next.js Image for optimization */}
      <Image 
        src="/hero-bg.png"
        alt="Horizon Courts Hero"
        fill
        className="object-cover object-center"
        priority
      />
      
      {/* Subtle Overlay */}
      <div className="absolute inset-0 bg-black/15" />

      {/* Content Container */}
      <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-start pt-24 md:pt-[16vh] lg:pt-36">
        
        {/* Main Heading */}
        <h1 className="text-white text-[42px] md:text-[clamp(58px,5.2vw,92px)] leading-[1.05] md:leading-[0.98] font-semibold tracking-tight md:tracking-[-0.04em] text-center max-w-[95%] md:max-w-[1100px] mx-auto">
          <span className="block md:inline md:whitespace-nowrap">Unleash Your Inner Champion Today.</span>
          <br className="hidden md:block" />
          <span className="block md:inline mt-1 md:mt-0 md:whitespace-nowrap"> All In One Place.</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-white/90 text-[15px] md:text-[17px] text-center max-w-[760px] mt-6 md:mt-8 px-4 font-normal leading-relaxed">
          Join the ultimate tennis experience — where passion meets performance,<br className="hidden md:block" />
          and every swing brings you closer to victory.
        </p>

        {/* CTA Button */}
        <button className="mt-8 bg-[#111111] text-white px-7 md:px-8 py-3.5 md:py-4 rounded-full text-[15px] md:text-base font-medium hover:bg-black transition-colors shadow-sm">
          Start your own journey
        </button>

      </div>

      {/* Bottom Left: Info + Avatars */}
      <div className="absolute bottom-6 left-6 md:bottom-[44px] md:left-[48px] flex flex-col md:flex-row items-start md:items-center gap-4 z-10">
        <p className="text-white text-[13px] md:text-[15px] font-medium leading-snug">
          Train with real professionals<br />
          Get the real results.
        </p>
        <div className="flex -space-x-3">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-700 overflow-hidden shadow-sm">
            <span className="bg-gradient-to-tr from-slate-100 to-slate-300 w-full h-full flex items-center justify-center">JD</span>
          </div>
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-700 overflow-hidden shadow-sm">
            <span className="bg-gradient-to-tr from-slate-200 to-slate-400 w-full h-full flex items-center justify-center">AS</span>
          </div>
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-700 overflow-hidden shadow-sm">
            <span className="bg-gradient-to-tr from-slate-300 to-slate-500 w-full h-full flex items-center justify-center">MR</span>
          </div>
        </div>
      </div>

      {/* Bottom Right: Social Links */}
      <div className="absolute bottom-6 right-6 md:bottom-[48px] md:right-[48px] flex flex-col md:flex-row items-end md:items-center gap-3 md:gap-6 z-10">
        {['Instagram', 'Facebook', 'Tik Tok'].map((social) => (
          <a 
            key={social} 
            href="#" 
            className="flex items-center gap-1 text-white text-[13px] md:text-[15px] font-medium hover:text-white/80 transition-colors"
          >
            {social}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="rotate-45">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 5 5 12"></polyline>
            </svg>
          </a>
        ))}
      </div>

    </div>
  );
}
