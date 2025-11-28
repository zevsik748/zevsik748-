import React from 'react';
import { Download, Key, Play, Eye, Terminal } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-900 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Не нужно быть программистом
            </h2>
            <div className="p-6 bg-gray-900/60 rounded-2xl border border-gray-800 backdrop-blur-sm">
                <p className="text-lg text-gray-300 leading-relaxed">
                    <span className="text-red-400 font-bold">ВАЖНО:</span> Не требуется знание Python, фронта, серверов и всего этого стека. 
                    Вся сложная часть — архитектура бота, интеграция с нейросетями, обработка ошибок — 
                    <span className="text-brand-accent font-bold"> уже сделана за тебя</span>.
                </p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-gray-800 via-brand-accent/50 to-gray-800 -z-10"></div>

            {/* Step 1 */}
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-brand-accent/50 transition-colors group">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-brand-dark group-hover:border-brand-accent transition-colors shadow-lg shadow-black/50">
                    <Download className="text-gray-400 group-hover:text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-center mb-3">1. Получаешь проект</h3>
                <p className="text-sm text-gray-400 text-center">
                    Ты получаешь готовый архив с кодом бота. Это "скелет", который уже умеет всё, что нужно.
                </p>
            </div>

            {/* Step 2 */}
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-brand-accent/50 transition-colors group">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-brand-dark group-hover:border-brand-accent transition-colors shadow-lg shadow-black/50">
                    <Key className="text-gray-400 group-hover:text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-center mb-3">2. Вставляешь ключи</h3>
                <p className="text-sm text-gray-400 text-center">
                    Открываешь файл конфигурации и просто вставляешь свои токены в отмеченные места. Без написания кода.
                </p>
            </div>

            {/* Step 3 */}
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-brand-accent/50 transition-colors group">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-brand-dark group-hover:border-brand-accent transition-colors shadow-lg shadow-black/50">
                    <Play className="text-gray-400 group-hover:text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-center mb-3">3. Запускаешь</h3>
                <p className="text-sm text-gray-400 text-center">
                    Запускаешь бота по инструкции одной командой. Система оживает на твоём сервере.
                </p>
            </div>

            {/* Step 4 */}
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-brand-accent/50 transition-colors group">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-brand-dark group-hover:border-brand-accent transition-colors shadow-lg shadow-black/50">
                    <Eye className="text-gray-400 group-hover:text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-center mb-3">4. Тестируешь</h3>
                <p className="text-sm text-gray-400 text-center">
                    Проверяешь готовые команды и смотришь, как бот генерирует контент для тебя и твоих клиентов.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;