import React from 'react';
import { Zap, Server, Cpu, Code } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden bg-[#0B0F19]">
      {/* Dynamic Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Date Badge */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-brand-accent/5 border border-brand-accent/30 text-brand-accent text-sm font-bold tracking-wide mb-10 shadow-[0_0_25px_rgba(16,185,129,0.2)] backdrop-blur-md hover:scale-105 transition-transform duration-300 cursor-default">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-accent"></span>
          </div>
          <span className="uppercase tracking-widest text-xs md:text-sm">Старт группы 1 декабря</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-8 leading-[1.1] drop-shadow-2xl">
          <span className="block text-white mb-2">Создай свой актив</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-emerald-300 to-cyan-300 drop-shadow-[0_0_35px_rgba(52,211,153,0.4)]">
            За одну неделю
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
           Доводим тебя до состояния, когда у тебя на своём сервере уже стоит <span className="text-white font-semibold">живой Telegram-бот с 42 нейросетями</span> внутри.
        </p>
        
        <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto border-t border-gray-800 pt-8">
            Ты начинаешь на нём зарабатывать, а не просто "интересоваться темой".
        </p>

        {/* Decorative Elements */}
        <div className="absolute top-[20%] left-[5%] opacity-10 hidden xl:block animate-[bounce_3s_infinite]">
            <Server size={64} className="text-white" />
        </div>
        <div className="absolute top-[30%] right-[8%] opacity-10 hidden xl:block animate-[bounce_4s_infinite]">
            <Cpu size={64} className="text-brand-accent" />
        </div>
      </div>
      
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0B0F19] to-transparent"></div>
    </section>
  );
};

export default Hero;