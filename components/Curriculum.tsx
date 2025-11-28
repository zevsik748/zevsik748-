import React from 'react';

const Curriculum: React.FC = () => {
  return (
    <section id="curriculum" className="py-24 bg-gray-900 text-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
          Что беру на себя и чему научу
        </h2>
        <p className="text-center text-gray-400 mb-16">
            За неделю мы проходим полный цикл: от чистого сервера до первых денег в кассе.
        </p>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-brand-accent before:to-transparent">
          
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 bg-gray-800 group-[.is-active]:bg-brand-accent text-slate-500 group-[.is-active]:text-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <span className="font-bold">1</span>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl glass-card border-gray-700 hover:border-brand-accent/30 transition-colors">
              <h3 className="font-bold text-xl mb-3 text-brand-accent">Технический запуск</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Настройка и запуск бота на твоём сервере. Подключение всех нейросетей и выбор рабочих режимов под твой кейс. Мы сделаем так, чтобы все 42 модели работали как часы.
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 bg-gray-800 group-[.is-active]:bg-brand-accent text-slate-500 group-[.is-active]:text-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <span className="font-bold">2</span>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl glass-card border-gray-700 hover:border-brand-accent/30 transition-colors">
              <h3 className="font-bold text-xl mb-3 text-brand-accent">Деньги и Монетизация</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Настройка логики тарификации. Разберем, что лучше работает: <span className="text-white">разовая генерация, подписка, пакеты или баланс</span>. Научу считать себестоимость запросов и уверенно ставить цену минимум <span className="text-white font-bold">х2 от своих затрат</span>.
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 bg-gray-800 group-[.is-active]:bg-brand-accent text-slate-500 group-[.is-active]:text-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <span className="font-bold">3</span>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl glass-card border-gray-700 hover:border-brand-accent/30 transition-colors">
              <h3 className="font-bold text-xl mb-3 text-brand-accent">Трафик и Клиенты</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Отдельный блок: как приводить клиентов. Какие ниши проще всего заходят. Как использовать Telegram-каналы, взаимопиары, и бесплатный трафик из <span className="text-white">VK, TikTok и Shorts</span>. Упаковка бота для продаж.
              </p>
            </div>
          </div>

           <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 bg-gray-800 group-[.is-active]:bg-brand-accent text-slate-500 group-[.is-active]:text-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <span className="font-bold">4</span>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl glass-card border-gray-700 hover:border-brand-accent/30 transition-colors">
              <h3 className="font-bold text-xl mb-3 text-brand-accent">Самостоятельность</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Объясню, как самому при необходимости менять модели, добавлять новые режимы и не ломать рабочий проект. Ты будешь полностью контролировать свой инструмент.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Curriculum;