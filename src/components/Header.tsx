import React, { useState } from 'react';
import { Search, Menu, X, ChevronDown, User } from 'lucide-react';
const NAV_ITEMS = [
'Головна',
'Світ',
'Політика',
'Економіка',
'Технології',
'Наука',
"Здоров'я",
'Клімат',
'Розслідування'];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const today = new Date('2026-05-24T00:00:00').toLocaleDateString('uk-UA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  return (
    <header className="w-full bg-white flex flex-col z-50 sticky top-0">
      {/* Top Utility Bar - desktop only */}
      <div className="w-full border-b border-zinc-200 bg-zinc-50 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between text-[11px] font-sans uppercase tracking-wider text-zinc-500">
          <div className="flex items-center space-x-6">
            <span>{today}</span>
            <div className="flex items-center space-x-1 cursor-pointer hover:text-zinc-900 transition-colors">
              <span>Видання: Міжнародне</span>
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-zinc-900 transition-colors">
              Розсилки
            </a>
            <a href="#" className="hover:text-zinc-900 transition-colors">
              Подкасти
            </a>
            <div className="flex items-center space-x-1 cursor-pointer hover:text-zinc-900 transition-colors">
              <User className="w-3 h-3" />
              <span>Увійти</span>
            </div>
            <a
              href="#"
              className="bg-zinc-900 text-white px-3 py-1 font-medium hover:bg-zinc-800 transition-colors">
              
              Підписатися
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="w-full border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between relative">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <button
              aria-label="Меню"
              onClick={() => setMenuOpen(true)}
              className="p-2 -ml-2 text-zinc-700 hover:text-black">
              
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              aria-label="Пошук"
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 text-zinc-700 hover:text-black hidden sm:block">
              
              <Search className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
            <a href="#" className="flex flex-col items-center leading-none">
              <span className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 uppercase">
                ВІСТКА
              </span>
            </a>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              aria-label="Пошук"
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 text-zinc-700 hover:text-black sm:hidden">
              
              <Search className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center space-x-1 text-xs sm:text-sm font-sans font-medium text-zinc-700 cursor-pointer hover:text-black">
              <span>UA</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a
              href="#"
              className="hidden md:inline-flex lg:hidden bg-zinc-900 text-white px-3 py-1.5 text-xs font-sans font-medium uppercase tracking-wide hover:bg-zinc-800 transition-colors">
              
              Підписатися
            </a>
          </div>
        </div>

        {/* Mobile search input */}
        {searchOpen &&
        <div className="border-t border-zinc-200 px-4 py-3 md:hidden">
            <div className="flex items-center max-w-7xl mx-auto">
              <Search className="w-4 h-4 text-zinc-400 mr-2" />
              <input
              type="search"
              placeholder="Пошук новин..."
              autoFocus
              className="flex-1 bg-transparent text-sm font-sans focus:outline-none placeholder:text-zinc-400" />
            
              <button
              onClick={() => setSearchOpen(false)}
              aria-label="Закрити пошук"
              className="text-zinc-500 hover:text-zinc-900 ml-2">
              
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        }
      </div>

      {/* Category Navigation - tablet/desktop */}
      <div className="w-full border-b border-zinc-200 bg-white hidden md:block">
        <nav className="max-w-6xl mx-auto px-4 h-11 lg:h-12 flex items-center justify-center space-x-5 lg:space-x-8 text-xs lg:text-sm font-sans font-medium text-zinc-700 overflow-x-auto whitespace-nowrap">
          {NAV_ITEMS.map((item) =>
          <a
            key={item}
            href="#"
            className="hover:text-black transition-colors">
            
              {item}
            </a>
          )}
        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen &&
      <div className="fixed inset-0 z-50 md:hidden">
          <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setMenuOpen(false)} />
        
          <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-4 h-14 border-b border-zinc-200">
              <span className="font-serif text-xl font-bold tracking-tight text-zinc-900 uppercase">
                ВІСТКА
              </span>
              <button
              aria-label="Закрити меню"
              onClick={() => setMenuOpen(false)}
              className="p-2 -mr-2 text-zinc-700">
              
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-2">
              {NAV_ITEMS.map((item) =>
            <a
              key={item}
              href="#"
              onClick={() => setMenuOpen(false)}
              className="block px-5 py-3 font-sans text-base font-medium text-zinc-800 hover:bg-zinc-50 border-b border-zinc-100">
              
                  {item}
                </a>
            )}
              <div className="px-5 py-4 space-y-3 mt-2 border-t border-zinc-200">
                <a
                href="#"
                className="block font-sans text-sm text-zinc-600 hover:text-zinc-900">
                
                  Розсилки
                </a>
                <a
                href="#"
                className="block font-sans text-sm text-zinc-600 hover:text-zinc-900">
                
                  Подкасти
                </a>
                <a
                href="#"
                className="flex items-center space-x-2 font-sans text-sm text-zinc-600 hover:text-zinc-900">
                
                  <User className="w-4 h-4" />
                  <span>Увійти</span>
                </a>
                <div className="flex items-center space-x-1 font-sans text-sm text-zinc-600">
                  <span>Мова: UA</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </nav>
            <div className="border-t border-zinc-200 p-4">
              <a
              href="#"
              className="block w-full text-center bg-zinc-900 text-white py-3 font-sans text-sm font-medium uppercase tracking-wide hover:bg-zinc-800 transition-colors">
              
                Підписатися
              </a>
            </div>
          </div>
        </div>
      }
    </header>);

}