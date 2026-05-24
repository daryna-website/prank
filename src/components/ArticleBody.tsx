import React from 'react';
import {
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Link as LinkIcon } from
'lucide-react';
export function ArticleBody() {
  return (
    <article className="w-full pb-16">
      {/* Hero Image - Wider than text container */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 mb-8 sm:mb-10">
        <figure className="w-full">
          <div className="aspect-[4/3] sm:aspect-[16/9] w-full bg-zinc-100 overflow-hidden">
            <img
              src="/strvnge-films-ZukLi8QOXZE-unsplash_(1).jpg"
              alt="Вилучена вогнепальна зброя та готівка під час спецоперації"
              className="w-full h-full object-cover" />
            
          </div>
          <figcaption className="mt-3 font-sans text-[13px] text-zinc-500">
            <span>
              Європейські правоохоронці провели одночасні обшуки у кількох
              країнах у межах міжнародної спецоперації.
            </span>
          </figcaption>
        </figure>
      </div>

      {/* Main Text Container */}
      <div className="max-w-[680px] mx-auto px-4 sm:px-6">
        <div className="font-body text-[17px] sm:text-[18px] md:text-[19px] leading-[1.7] text-zinc-800 space-y-5 sm:space-y-6">
          <p className="first-letter:text-5xl sm:first-letter:text-6xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:text-zinc-900">
            Європейські правоохоронні органи проводять масштабне розслідування
            щодо міжнародної мережі незаконного продажу зброї, яка, за даними
            слідства, діяла на території кількох країн Європейського Союзу.
          </p>

          <p>
            За інформацією слідчих, одним із ключових фігурантів справи є
            громадянин Італії віком приблизно до 30 років, якого наразі активно
            розшукують правоохоронці кількох держав. Його ім'я офіційно не
            розголошується в інтересах слідства.
          </p>

          <p>
            За попередніми даними, підозрюваний міг координувати логістику та
            фінансування незаконних поставок зброї через мережу посередників у
            Центральній та Східній Європі. Слідчі вважають, що учасники схеми
            використовували зашифровані канали зв'язку, підроблені транспортні
            документи та криптовалютні платежі для приховування операцій.
          </p>

          {/* Inline Image 1 */}
          <figure className="my-10">
            <div className="aspect-[3/2] w-full bg-zinc-100 overflow-hidden">
              <img
                src="/logan-weaver-lgnwvr-y7Juo7Tltdw-unsplash_(1).jpg"
                alt="Слідчий аналізує електронні пристрої під час розслідування"
                className="w-full h-full object-cover grayscale-[20%]" />
              
            </div>
            <figcaption className="mt-2 font-sans text-[13px] text-zinc-500">
              Слідчі вивчають вилучені документи та електронні пристрої у
              тимчасовому командному центрі в Брюсселі.
            </figcaption>
          </figure>

          <p>
            У межах міжнародної спецоперації правоохоронці провели обшуки в
            Італії, Бельгії, Польщі та Німеччині. Під час рейдів було вилучено
            вогнепальну зброю, боєприпаси, електронні пристрої та фінансову
            документацію, яка зараз аналізується слідчими.
          </p>

          <p>
            Правоохоронці також перевіряють інформацію про нещодавнє перебування
            розшукуваного в Іспанії та Польщі, де, за даними джерел, могли
            відбуватися зустрічі з потенційними учасниками мережі.
          </p>

          <p>
            Джерела, знайомі з ходом розслідування, повідомляють, що
            правоохоронці протягом кількох місяців здійснювали спостереження за
            особами, які можуть бути пов'язані з мережею незаконного обігу
            зброї. Слідчі також перевіряють можливі зв'язки угрупування з
            організованими кримінальними структурами на півдні Європи.
          </p>

          {/* Pull Quote */}
          <blockquote className="my-8 sm:my-10 pl-4 sm:pl-6 border-l-4 border-red-700">
            <p className="font-serif text-xl sm:text-2xl md:text-[26px] leading-snug italic text-zinc-900 mb-4">
              «Це одна з найбільших міжнародних справ щодо незаконного обігу
              зброї за останні роки. Співпраця між правоохоронними органами
              різних країн залишається ключовою для встановлення всіх учасників
              мережі».
            </p>
            <footer className="font-sans text-sm font-medium text-zinc-600 uppercase tracking-wide">
              — Представник слідчої групи
            </footer>
          </blockquote>

          {/* Inline Image 2 */}
          <figure className="my-10">
            <div className="aspect-[16/9] w-full bg-zinc-100 overflow-hidden">
              <img
                src="/marek-studzinski-FrZQusy6Eys-unsplash.jpg"
                alt="Боєприпаси та готівка в євро — фінансування незаконного обігу зброї"
                className="w-full h-full object-cover" />
              
            </div>
            <figcaption className="mt-2 font-sans text-[13px] text-zinc-500">
              Правоохоронці відстежують складні фінансові мережі, зокрема
              криптовалютні перекази, які, ймовірно, використовувалися для
              фінансування операцій.
            </figcaption>
          </figure>

          <p>
            Офіційні підозри у справі наразі не оголошені, однак слідчі не
            виключають появи міжнародних ордерів на арешт найближчим часом.
          </p>
        </div>

        {/* Newsletter Prompt */}
        <div className="my-10 sm:my-12 p-5 sm:p-6 bg-zinc-50 border border-zinc-200 text-center">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-zinc-900 mb-2">
            Розсилка ВІСТКА GLOBAL
          </h3>
          <p className="font-sans text-sm text-zinc-600 mb-4">
            Отримуйте найважливіші міжнародні розслідування на свою електронну
            пошту щотижня.
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2 sm:gap-0">
            <input
              type="email"
              placeholder="Ваша електронна пошта"
              className="flex-1 border border-zinc-300 px-4 py-2.5 font-sans text-sm focus:outline-none focus:border-zinc-500" />
            
            <button className="bg-zinc-900 text-white px-6 py-2.5 font-sans text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap">
              Підписатися
            </button>
          </div>
        </div>

        {/* Bottom Social Share */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between">
          <span className="font-sans text-xs sm:text-sm font-bold uppercase tracking-widest text-zinc-900 mb-4 sm:mb-0">
            Поділитися статтею
          </span>
          <div className="flex items-center space-x-2 flex-wrap gap-y-2">
            <button
              aria-label="Поділитися у Twitter"
              className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors">
              
              <Twitter className="w-4 h-4" />
            </button>
            <button
              aria-label="Поділитися у Facebook"
              className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors">
              
              <Facebook className="w-4 h-4" />
            </button>
            <button
              aria-label="Поділитися у LinkedIn"
              className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors">
              
              <Linkedin className="w-4 h-4" />
            </button>
            <button
              aria-label="Надіслати поштою"
              className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors">
              
              <Mail className="w-4 h-4" />
            </button>
            <button
              aria-label="Скопіювати посилання"
              className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors">
              
              <LinkIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>);

}