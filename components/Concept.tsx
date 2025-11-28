import React from 'react';

const Concept: React.FC = () => {
  return (
    <section className="py-16 bg-[#0B0F19] border-t border-gray-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="glass-card p-8 md:p-12 rounded-3xl border border-brand-accent/20 bg-gradient-to-b from-gray-900 to-gray-900/50">
            <h2 className="text-2xl md:text-4xl font-bold mb-8 text-white">
                В понедельник стартуем мини-группой
            </h2>
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                    <span className="text-brand-accent font-bold">Наша цель проста:</span> за одну неделю пройти путь от идеи до рабочего бизнеса. Мы не учим теории ради теории. Мы делаем так, чтобы через 7 дней у тебя был инструмент, который приносит деньги.
                </p>
                <p>
                    Ты получаешь не просто код, а настроенную систему. Живой бот, который умеет создавать видео, картинки, музыку и говорить голосом. И самое главное — он стоит на <strong>твоем</strong> сервере, и весь доход с него идет <strong>тебе</strong>.
                </p>
                <div className="p-6 bg-brand-accent/5 rounded-xl border border-brand-accent/10 mt-6">
                    <p className="text-white italic">
                        "Твоя задача — собрать по инструкции, а не писать с нуля. Ты переходишь из категории наблюдателя в категорию владельца сервиса."
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Concept;