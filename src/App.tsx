import React from 'react';
import { Header } from './components/Header';
import { ArticleHeader } from './components/ArticleHeader';
import { ArticleBody } from './components/ArticleBody';
import { RelatedNews } from './components/RelatedNews';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 w-full">
        <ArticleHeader />
        <ArticleBody />
        <RelatedNews />
      </main>
      <Footer />
    </div>);

}