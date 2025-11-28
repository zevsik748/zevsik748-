import React from 'react';
import { Check, ArrowRight, CreditCard, AlertTriangle, Info } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-[#0B0F19]">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Value Anchor Text */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Стоимость участия</span>
            </h2>
            <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 mb-8 backdrop-blur-sm">
                <p className="text-gray-300 text-lg leading-relaxed">
                    По рынку разработка подобного бота "под ключ" без обучения легко уходит в диапазон от нескольких десятков тысяч до <span className="text-white font-bold">100 000 ₽+</span> за проект.
                </p>
                <p className="text-gray-400 mt-4 text-sm">
                    Здесь ты получаешь и готовый рабочий бот, и разбор, как он устроен, и понимание, как привозить трафик. Цена мягкая ещё и потому, что мне реально интересно помогать другим зарабатывать на том, на чём зарабатываю сам, и собирать портфолио живых кейсов.
                </p>
            </div>
        </div>

        <div className="max-w-5xl mx-auto bg-gray-900/40 backdrop-blur-2xl rounded-3xl border border-gray-700/50 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] group hover:border-brand-accent/30 transition-colors duration-500">
            <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 flex flex-col justify-between relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-20"></div>
                    
                    <div>
                        <div className="inline-block px-3 py-1 rounded-md bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider mb-6">
                            Мини-группа до 5 человек
                        </div>
                        <h2 className="text-3xl font-bold mb-4 text-white">Всё включено</h2>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Чтобы сохранить качество и нормально вовлечься в каждого, я беру максимум 5 человек. Мы успеваем не просто "поставить бота", а довести до первых продаж.
                        </p>
                        
                        <div className="space-y-5 mb-8">
                            {[
                                'Готовый код бота (42 нейросети)',
                                'Инструкция по настройке сервера',
                                'Блок по трафику (Shorts, Reels, VK)',
                                'Схемы монетизации и расчет цены',
                                'Личная поддержка и разборы'
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 group/item">
                                    <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700 group-hover/item:border-brand-accent/50 group-hover/item:bg-brand-accent/10 transition-colors">
                                        <Check size={16} className="text-brand-accent" />
                                    </div>
                                    <span className="text-gray-300 group-hover/item:text-white transition-colors">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Spots Counter */}
                    <div className="mt-8 p-5 bg-gradient-to-r from-amber-500/10 to-orange-600/10 border border-amber-500/20 rounded-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 bg-amber-500/10 blur-[40px]"></div>
                        <div className="flex justify-between items-end mb-3 relative z-10">
                            <span className="text-amber-400 font-bold uppercase text-xs tracking-wider flex items-center gap-2">
                                <AlertTriangle size={14} />
                                Осталось мест
                            </span>
                            <span className="text-2xl font-black text-white leading-none">2 <span className="text-sm text-gray-500 font-medium">/ 5</span></span>
                        </div>
                        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden relative z-10">
                            <div className="h-full bg-gradient-to-r from-amber-400 to-orange-600 w-[60%] shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-950/50 p-8 md:p-12 flex flex-col justify-center border-l border-gray-800 relative">
                     <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                    <div className="text-center mb-8 relative z-10">
                        <p className="text-gray-500 mb-2 uppercase tracking-widest text-xs font-bold">Полная стоимость</p>
                        <div className="text-6xl font-black text-white mb-2 tracking-tighter">15 000 ₽</div>
                        <p className="text-sm text-brand-accent/80 font-medium">Фиксируем место за 50%</p>
                    </div>

                    <div className="space-y-4 mb-8 relative z-10">
                        <div className="flex justify-between items-center p-4 rounded-xl bg-gray-900 border border-brand-accent/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                            <span className="text-gray-200 font-medium flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                                Сейчас (бронь)
                            </span>
                            <span className="text-xl font-bold text-brand-accent">7 500 ₽</span>
                        </div>
                        <div className="flex justify-between items-center p-4 rounded-xl bg-gray-900/30 border border-dashed border-gray-700 text-gray-500">
                            <span className="font-medium">После результата</span>
                            <span className="text-xl font-bold">7 500 ₽</span>
                        </div>
                        <p className="text-xs text-center text-gray-500">
                            Вторая часть оплачивается, когда твой бот уже запущен и работает.
                        </p>
                    </div>

                    {/* Payment Image */}
                    <div className="mb-6 rounded-xl overflow-hidden border border-gray-700 bg-white relative group/qr transition-transform hover:scale-[1.02] duration-300">
                        <img 
                            src="https://s3.iimg.su/s/28/g5H1BJgxH5MmAiwCcCNNt7diz9PMMu6kLqKs6Bk6.jpg" 
                            alt="Реквизиты для оплаты" 
                            className="w-full h-auto object-cover"
                        />
                         <div className="absolute bottom-0 left-0 w-full bg-black/80 backdrop-blur-md p-3 text-center border-t border-gray-700">
                            <p className="text-white text-sm font-bold flex items-center justify-center gap-2">
                                <CreditCard size={16} className="text-gray-300" />
                                Реквизиты для перевода на фото
                            </p>
                        </div>
                    </div>

                    <a 
                        href="https://t.me/dmitriy_ferixdi" 
                        target="_blank" 
                        rel="noreferrer"
                        className="relative z-10 w-full py-4 bg-brand-accent hover:bg-emerald-400 text-brand-dark font-black text-lg rounded-xl text-center transition-all flex items-center justify-center gap-2 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:-translate-y-1"
                    >
                        Я оплатил, вот скриншот
                        <ArrowRight size={22} />
                    </a>
                    
                    <div className="text-center space-y-2 relative z-10">
                        <p className="text-sm text-gray-400">
                            Если хочешь попасть в пятёрку, просто напиши.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;