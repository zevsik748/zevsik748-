import React, { useState } from 'react';
import { modelsList } from '../data/models';
import { Video, Image, Music, Mic, Grid, Terminal } from 'lucide-react';

const AiList: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'video' | 'image' | 'audio'>('all');

  const categories = [
    { id: 'all', label: 'Все модели', icon: Grid },
    { id: 'video', label: 'Видео & Анимация', icon: Video },
    { id: 'image', label: 'Изображения', icon: Image },
    { id: 'audio', label: 'Звук & Голос', icon: Mic },
  ];

  const filteredModels = filter === 'all' 
    ? modelsList 
    : modelsList.filter(m => m.category === filter || (filter === 'video' && m.category === 'text'));

  return (
    <section className="py-20 relative">
        <div className="absolute inset-0 bg-brand-light/20 skew-y-3 transform origin-top-left -z-10"></div>
        
        <div className="container mx-auto px-4">
            <div className="text-center mb-12 max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">42 Нейросети под капотом</h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    Внутри бота будет доступ ко всем 42 моделям — это движки под разные задачи: видео, картинки, улучшение изображений, музыка, голос, лип-синк.
                </p>
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 inline-block text-left max-w-2xl">
                    <p className="text-gray-400 text-sm italic">
                        <span className="text-brand-accent not-italic font-bold">💡 Для пользователя</span> это выглядит как простой набор режимов: сделать видео, нарисовать обложку, улучшить фото, создать музыку. Ты не объясняешь людям, какая именно модель сейчас работает — они просто получают нужный результат.
                    </p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setFilter(cat.id as any)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                            filter === cat.id 
                            ? 'bg-brand-accent text-brand-dark shadow-lg shadow-emerald-500/20' 
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                    >
                        <cat.icon size={18} />
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredModels.map((model, idx) => (
                    <div 
                        key={idx} 
                        className="glass-card p-4 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors group"
                    >
                        <div className={`p-2 rounded-lg ${
                            model.category === 'video' ? 'bg-blue-500/20 text-blue-400' :
                            model.category === 'image' ? 'bg-purple-500/20 text-purple-400' :
                            model.category === 'audio' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                        }`}>
                           {model.category === 'video' && <Video size={16} />}
                           {model.category === 'image' && <Image size={16} />}
                           {model.category === 'audio' && <Mic size={16} />}
                           {(model.category === 'text' || model.category === 'utility') && <Terminal size={16} />}
                        </div>
                        <span className="text-sm font-medium text-gray-200 group-hover:text-white truncate">
                            {model.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default AiList;