'use client';

import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const t = useTranslations('nav');
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (sectionId: string) => {
    const currentLocale = isCurrentLocale('en') ? 'en' : 'es';
    
    // If we're on the homepage, scroll to section
    if (pathname === `/${currentLocale}` || pathname === '/') {
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If we're on a different page, navigate to homepage with anchor
      if (sectionId === 'hero') {
        window.location.href = `/${currentLocale}`;
      } else {
        window.location.href = `/${currentLocale}#${sectionId}`;
      }
    }
    setIsOpen(false);
  };

  const handleProjectsNavigation = () => {
    const currentLocale = isCurrentLocale('en') ? 'en' : 'es';
    
    // If we're already on projects page, scroll to top
    if (pathname.includes('/projects')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (pathname === `/${currentLocale}` || pathname === '/') {
      // If we're on homepage, scroll to projects section
      const element = document.getElementById('projects');
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Navigate to projects page
      window.location.href = `/${currentLocale}/projects`;
    }
    setIsOpen(false);
  };

  const isCurrentLocale = (locale: string) => {
    return pathname.startsWith(`/${locale}`);
  };

  const switchLocale = () => {
    const currentLocale = isCurrentLocale('en') ? 'es' : 'en';
    const newPath = pathname.replace(/^\/[a-z]{2}/, `/${currentLocale}`);
    window.location.href = newPath;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-slate-700/50' 
        : 'bg-slate-900/20 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Mejorado */}
          <div className="flex-shrink-0">
            <button
              onClick={() => handleNavigation('hero')}
              className="group flex items-center gap-3 py-2 px-1 transition-all duration-300"
              aria-label="Go to homepage"
              title="Go to homepage"
            >
              {/* Logo Icon */}
              <div className="relative">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center transition-all duration-300 ${
                  isScrolled ? 'shadow-lg' : 'shadow-xl'
                } group-hover:shadow-blue-500/25 group-hover:scale-105`}>
                  <span className="text-white font-bold text-lg">MZ</span>
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300"></div>
              </div>
              
              {/* Logo Text */}
              <div className="hidden sm:block">
                <div className="text-white font-bold text-xl group-hover:text-blue-400 transition-colors duration-300">
                  Marvin Zavala
                </div>
                <div className="text-slate-400 text-sm font-medium -mt-1">
                  Full-Stack Developer
                </div>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Mejorada */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-2">
              {/* Navigation Links */}
              <div className="flex items-center space-x-1 bg-slate-800/50 backdrop-blur-sm rounded-2xl px-2 py-1 border border-slate-700/50">
                <button
                  onClick={() => handleNavigation('hero')}
                  className="px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium text-sm"
                  aria-label="Navigate to home section"
                >
                  {t('home')}
                </button>
                <button
                  onClick={() => handleProjectsNavigation()}
                  className="px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium text-sm"
                  aria-label="Navigate to projects section"
                >
                  {t('projects')}
                </button>
                <button
                  onClick={() => handleNavigation('services')}
                  className="px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium text-sm"
                  aria-label="Navigate to services section"
                >
                  {t('services')}
                </button>
                <button
                  onClick={() => handleNavigation('skills')}
                  className="px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium text-sm"
                  aria-label="Navigate to skills section"
                >
                  {t('skills')}
                </button>
                <button
                  onClick={() => handleNavigation('about')}
                  className="px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium text-sm"
                  aria-label="Navigate to about section"
                >
                  {t('about')}
                </button>
                <button
                  onClick={() => handleNavigation('contact')}
                  className="px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium text-sm"
                  aria-label="Navigate to contact section"
                >
                  {t('contact')}
                </button>
              </div>
              
              {/* Language Switcher Mejorado */}
              <button
                onClick={switchLocale}
                className="ml-3 p-3 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group"
                title={`Switch to ${isCurrentLocale('en') ? 'Español' : 'English'}`}
                aria-label={`Switch language to ${isCurrentLocale('en') ? 'Spanish' : 'English'}`}
              >
                <Globe className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </button>
            </div>
          </div>

          {/* Mobile menu button Mejorado */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Mejorada */}
        {isOpen && (
          <div className="md:hidden">
            <div className="mx-4 mt-4 mb-6 p-4 bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50">
              <div className="space-y-2">
                <button
                  onClick={() => handleNavigation('hero')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium"
                  aria-label="Navigate to home section"
                >
                  {t('home')}
                </button>
                <button
                  onClick={() => handleProjectsNavigation()}
                  className="block w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium"
                  aria-label="Navigate to projects section"
                >
                  {t('projects')}
                </button>
                <button
                  onClick={() => handleNavigation('services')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium"
                  aria-label="Navigate to services section"
                >
                  {t('services')}
                </button>
                <button
                  onClick={() => handleNavigation('skills')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium"
                  aria-label="Navigate to skills section"
                >
                  {t('skills')}
                </button>
                <button
                  onClick={() => handleNavigation('about')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium"
                  aria-label="Navigate to about section"
                >
                  {t('about')}
                </button>
                <button
                  onClick={() => handleNavigation('contact')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium"
                  aria-label="Navigate to contact section"
                >
                  {t('contact')}
                </button>
                
                {/* Divider */}
                <div className="border-t border-slate-700/50 my-3"></div>
                
                <button
                  onClick={switchLocale}
                  className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-300 font-medium"
                  aria-label={`Switch language to ${isCurrentLocale('en') ? 'Spanish' : 'English'}`}
                >
                  <Globe className="w-5 h-5" />
                  <span>{isCurrentLocale('en') ? 'Español' : 'English'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}