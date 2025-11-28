import React from 'react';
import { Layers, Terminal, Rocket, CheckSquare } from 'lucide-react';

const Features: React.FC = () => {
  const steps = [
    {
      icon: Layers,
      title: "Готовый шаблон",
      desc: "Логика, архитектура и обработка ошибок уже написаны. Ты получаешь готовый проект."
    },
    {
      icon: Terminal,
      title: "Без кода",
      desc: "Не нужно знать Python. Ты работаешь по инструкции: скопировал — вставил — запустил."
    },
    {
      icon: Rocket,
      title: "Быстрый старт",
      desc: "За неделю проходим путь от пустого сервера до приема первых платежей."
    },
    {
      icon: CheckSquare,
      title: "Простая схема",
      desc: "Вставляешь свои ключи в отмеченные места и нажимаешь нужную команду."
    }
  ];

  return (
    <section className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 hover:border-brand-accent/50 transition-colors">
              <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center mb-4 text-brand-accent">
                <step.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;