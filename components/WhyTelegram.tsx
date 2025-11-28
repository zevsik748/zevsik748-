import React from 'react';
import { ShieldCheck, Smartphone, Globe, XCircle, CheckCircle, Layout } from 'lucide-react';

const WhyTelegram: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6">
          Почему <span className="text-brand-accent">Telegram</span>, а не сайт?
        </h2>
        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
            С сайтами в России всё сложнее: блокировки, ограничения, VPN, постоянно меняющиеся правила доступа. Telegram остаётся островком стабильности.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Websites Side */}
          <div className="glass-card p-8 rounded-2xl border-l-4 border-red-500/30 opacity-80 hover:opacity-100 transition-all duration-500">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="text-gray-400" size={32} />
              <h3 className="text-2xl font-bold text-gray-300">Проблемы с сайтами</h3>
            </div>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-1" size={20} />
                <div>
                    <strong className="block text-gray-200">Блокировки и VPN</strong>
                    <p className="text-gray-400 text-sm">Клиентам сложно зайти, если сайт попадает под раздачу блокировок.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-1" size={20} />
                <div>
                    <strong className="block text-gray-200">Техническая рутина</strong>
                    <p className="text-gray-400 text-sm">Нужно возиться с VPS, SSL сертификатами, безопасностью сервера и защитой от атак.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-1" size={20} />
                <div>
                    <strong className="block text-gray-200">Сложный возврат</strong>
                    <p className="text-gray-400 text-sm">Человек закрыл вкладку и забыл. Вернуть его на сайт стоит денег.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Telegram Side */}
          <div className="glass-card p-8 rounded-2xl border-l-4 border-brand-accent relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-32 bg-brand-accent/5 blur-[100px] group-hover:bg-brand-accent/10 transition-all"></div>
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <Smartphone className="text-brand-accent" size={32} />
              <h3 className="text-2xl font-bold text-white">Сила Telegram</h3>
            </div>
            <ul className="space-y-5 relative z-10">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-brand-accent shrink-0 mt-1" size={20} />
                <div>
                    <strong className="block text-white">Стабильная точка входа</strong>
                    <p className="text-gray-300 text-sm">Он установлен у большинства. Люди и так сидят в мессенджере.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-brand-accent shrink-0 mt-1" size={20} />
                <div>
                    <strong className="block text-white">Бот — это ещё один чат</strong>
                    <p className="text-gray-300 text-sm">К нему легко вернуться в любой момент. Он всегда в списке контактов.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-brand-accent shrink-0 mt-1" size={20} />
                <div>
                    <strong className="block text-white">Без борьбы с инфраструктурой</strong>
                    <p className="text-gray-300 text-sm">Ты не воюешь с блокировками, а опираешься на привычный канал.</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 pt-6 border-t border-gray-700 relative z-10">
                 <div className="flex items-start gap-3">
                    <Layout className="text-blue-400 shrink-0 mt-1" size={20} />
                    <div>
                        <strong className="block text-blue-100">Можно связать с сайтом</strong>
                        <p className="text-gray-400 text-sm mt-1">
                            У тебя остаётся возможность добавить на сайт кнопку запуска бота или встроить виджет. Сайт работает как витрина, а вся "магия" и генерация — внутри Telegram.
                        </p>
                    </div>
                 </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTelegram;