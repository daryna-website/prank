import React from 'react';
export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-zinc-200 pt-10 sm:pt-12 lg:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12 lg:mb-16">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <span className="font-serif text-2xl font-bold tracking-tight text-zinc-900 uppercase mb-4 block">
              ВІСТКА
            </span>
            <p className="font-sans text-sm text-zinc-500 leading-relaxed">
              Міжнародна журналістика з 1987 року. Безкомпромісні розслідування
              та глобальне висвітлення подій.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-zinc-900 mb-4">
              Розділи
            </h4>
            <ul className="space-y-3 font-sans text-sm text-zinc-600">
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Світові новини
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Політика
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Бізнес і фінанси
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Наука і технології
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Розслідування
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-zinc-900 mb-4">
              Про нас
            </h4>
            <ul className="space-y-3 font-sans text-sm text-zinc-600">
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Редакція
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Кар'єра
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Журналістські стандарти
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Контакти
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Запити для преси
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-zinc-900 mb-4">
              Правова інформація
            </h4>
            <ul className="space-y-3 font-sans text-sm text-zinc-600">
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Умови користування
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Політика конфіденційності
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Політика щодо файлів cookie
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-900 transition-colors">
                  Доступність
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-200 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-zinc-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} ВІСТКА GLOBAL Media Group. Усі
            права захищені.
          </p>
          <div className="flex items-center space-x-5 sm:space-x-6 font-sans text-xs text-zinc-500">
            <a href="#" className="hover:text-zinc-900 transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-zinc-900 transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-zinc-900 transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-zinc-900 transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>);

}