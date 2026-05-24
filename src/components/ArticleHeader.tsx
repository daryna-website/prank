import React from 'react';
import { Share2, Bookmark, Headphones } from 'lucide-react';
export function ArticleHeader() {
  return (
    <div className="max-w-[720px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-6">
      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-sans uppercase tracking-wider text-zinc-500 mb-6">
        <a href="#" className="hover:text-zinc-900 transition-colors">
          Головна
        </a>
        <span>/</span>
        <a href="#" className="hover:text-zinc-900 transition-colors">
          Світ
        </a>
        <span>/</span>
        <a href="#" className="hover:text-zinc-900 transition-colors">
          Європа
        </a>
        <span>/</span>
        <span className="text-zinc-900 font-medium">
          Міжнародна злочинність
        </span>
      </nav>

      {/* Category & Live Indicator */}
      <div className="flex items-center space-x-3 mb-4">
        <span className="text-red-700 text-xs font-sans font-bold uppercase tracking-widest">
          Міжнародна злочинність
        </span>
        <span className="flex items-center text-red-700 text-[10px] font-sans font-bold uppercase tracking-wider bg-red-50 px-2 py-0.5 rounded-sm border border-red-100">
          <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-1.5 animate-pulse"></span>
          Оновлено
        </span>
      </div>

      {/* Headline */}
      <h1 className="font-serif text-[28px] sm:text-4xl md:text-[44px] leading-[1.15] font-bold text-zinc-900 mb-4 sm:mb-5">
        Європейські слідчі розшукують громадянина Італії у справі про
        міжнародний обіг зброї
      </h1>

      {/* Summary / Deck */}
      <p className="font-body text-lg sm:text-xl md:text-[22px] leading-relaxed text-zinc-600 mb-6 sm:mb-8">
        Правоохоронці кількох країн координують розслідування діяльності мережі
        незаконного продажу зброї, пов'язаної з організованими кримінальними
        структурами.
      </p>

      {/* Meta & Utilities Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between py-4 border-y border-zinc-200">
        <div className="flex flex-col mb-4 md:mb-0">
          <span className="font-sans text-sm font-semibold text-zinc-900">
            Автор: Софія Марченко,{' '}
            <span className="font-normal text-zinc-600">
              кореспондентка з європейських справ
            </span>
          </span>
          <div className="flex items-center space-x-2 mt-1 font-sans text-xs text-zinc-500">
            <span>24 травня 2026</span>
            <span>•</span>
            <span>Брюссель</span>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-x-4 gap-y-2">
          <button className="flex items-center space-x-1.5 text-zinc-600 hover:text-zinc-900 transition-colors font-sans text-[11px] sm:text-xs font-medium uppercase tracking-wide">
            <Headphones className="w-4 h-4" />
            <span>Слухати 8 хв</span>
          </button>
          <div className="w-px h-4 bg-zinc-300 hidden sm:block"></div>
          <button className="flex items-center space-x-1.5 text-zinc-600 hover:text-zinc-900 transition-colors font-sans text-[11px] sm:text-xs font-medium uppercase tracking-wide">
            <Share2 className="w-4 h-4" />
            <span>Поділитися</span>
          </button>
          <button className="flex items-center space-x-1.5 text-zinc-600 hover:text-zinc-900 transition-colors font-sans text-[11px] sm:text-xs font-medium uppercase tracking-wide">
            <Bookmark className="w-4 h-4" />
            <span>Зберегти</span>
          </button>
        </div>
      </div>
    </div>);

}