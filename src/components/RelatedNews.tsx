import React from 'react';
export function RelatedNews() {
  const articles = [
  {
    id: 1,
    category: 'Європа',
    headline:
    'Французькі правоохоронці ліквідували морський маршрут контрабанди зброї',
    date: '22 травня 2026',
    image: "/alexeypaarshukov-yKnU7LOM7oE-unsplash.jpg"

  },
  {
    id: 2,
    category: 'Міжнародна злочинність',
    headline:
    'Європол оголосив про спецоперацію проти організованого злочинного угрупування',
    date: '20 травня 2026',
    image: "/sasun-bughdaryan-o0Ef426Zs68-unsplash.jpg"

  },
  {
    id: 3,
    category: 'Німеччина',
    headline:
    'Поліція Німеччини затримала підозрюваних у справі про незаконне постачання боєприпасів',
    date: '18 травня 2026',
    image:
    'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&q=80&w=600'
  }];

  return (
    <section className="w-full bg-zinc-50 border-t border-zinc-200 py-10 sm:py-12 lg:py-16">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6 sm:mb-8 pb-4 border-b border-zinc-200">
          <h2 className="font-sans text-base sm:text-lg font-bold uppercase tracking-widest text-zinc-900">
            Схожі новини
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {articles.map((article) =>
          <article
            key={article.id}
            className="group cursor-pointer flex flex-col">
            
              <div className="aspect-[3/2] w-full bg-zinc-200 overflow-hidden mb-4">
                <img
                src={article.image}
                alt={article.headline}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              
              </div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-red-700 mb-2">
                {article.category}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold leading-tight text-zinc-900 mb-2 group-hover:text-zinc-600 transition-colors">
                {article.headline}
              </h3>
              <span className="font-sans text-xs text-zinc-500 mt-auto">
                {article.date}
              </span>
            </article>
          )}
        </div>
      </div>
    </section>);

}