import { useState } from 'react';
import {
  Menu, X, TrendingUp, FileText, CheckCircle2, Clock, Target, Shield,
  Play, Home, ArrowRight, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Moon, Sun
} from 'lucide-react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { SolutionSection } from './components/SolutionSection';
import {
  SegmentationSection,
  HowItWorksSection,
  DifferentiatorsSection,
  ResultsSection,
  PlansSection,
  CTASection
} from './components/AllSections';

function AppContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 z-50 transition-colors">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">Vivienda360</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('solucion')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.solution')}
              </button>
              <button onClick={() => scrollToSection('como-funciona')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.howItWorks')}
              </button>
              <button onClick={() => scrollToSection('beneficios')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.benefits')}
              </button>
              <button onClick={() => scrollToSection('planes')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.plans')}
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t('nav.contact')}
              </button>

              {/* Language Toggle */}
              <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setLanguage('es')}
                  className={`px-3 py-1.5 rounded text-sm transition-all ${
                    language === 'es'
                      ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  ES
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1.5 rounded text-sm transition-all ${
                    language === 'en'
                      ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>

              <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                {t('nav.requestDemo')}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-900 dark:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-col gap-4">
                <button onClick={() => scrollToSection('solucion')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 text-left">
                  {t('nav.solution')}
                </button>
                <button onClick={() => scrollToSection('como-funciona')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 text-left">
                  {t('nav.howItWorks')}
                </button>
                <button onClick={() => scrollToSection('beneficios')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 text-left">
                  {t('nav.benefits')}
                </button>
                <button onClick={() => scrollToSection('planes')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 text-left">
                  {t('nav.plans')}
                </button>
                <button onClick={() => scrollToSection('contacto')} className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 text-left">
                  {t('nav.contact')}
                </button>

                {/* Mobile Language & Theme Toggles */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                    <button
                      onClick={() => setLanguage('es')}
                      className={`px-3 py-1.5 rounded text-sm transition-all ${
                        language === 'es'
                          ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      ES
                    </button>
                    <button
                      onClick={() => setLanguage('en')}
                      className={`px-3 py-1.5 rounded text-sm transition-all ${
                        language === 'en'
                          ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                  >
                    {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  </button>
                </div>

                <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                  {t('nav.requestDemo')}
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full">
                <Shield className="w-4 h-4" />
                <span className="text-sm">{t('hero.badge')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                {t('hero.title')}
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30">
                  {t('hero.requestDemo')}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-lg hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-center gap-2">
                  <Play className="w-5 h-5" />
                  {t('hero.seeHowWorks')}
                </button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{t('hero.mivivienda')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{t('hero.sbs')}</span>
                </div>
              </div>
            </div>

            {/* Mockup Visual */}
            <div className="relative">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{t('hero.mockup.title')}</h3>
                    <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1 rounded-full">{t('hero.mockup.status')}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">{t('hero.mockup.amount')}</p>
                      <p className="text-xl font-bold text-blue-900 dark:text-blue-300">S/ 250,000</p>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">{t('hero.mockup.monthlyPayment')}</p>
                      <p className="text-xl font-bold text-blue-900 dark:text-blue-300">S/ 1,847</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">TEA</span>
                      <span className="font-semibold text-gray-900 dark:text-white">8.5%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">TCEA</span>
                      <span className="font-semibold text-gray-900 dark:text-white">9.2%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">{t('hero.mockup.monthlyPayment')}</span>
                      <span className="font-semibold text-gray-900 dark:text-white">20 {language === 'es' ? 'años' : 'years'}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-600 dark:text-gray-400">{t('hero.mockup.progress')}</span>
                      <span className="text-xs font-semibold text-gray-900 dark:text-white">{t('hero.mockup.year')} 5 {t('hero.mockup.of')} 20</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 bg-blue-600 rounded"></div>
                      <span className="text-gray-600 dark:text-gray-400">{t('hero.mockup.capital')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 bg-orange-500 rounded"></div>
                      <span className="text-gray-600 dark:text-gray-400">{t('hero.mockup.interest')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600 dark:bg-blue-500 rounded-2xl opacity-10 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMA SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('problem.title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">{t('problem.subtitle')}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('problem.confusion.title')}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{t('problem.confusion.desc')}</p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('problem.time.title')}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{t('problem.time.desc')}</p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('problem.lost.title')}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{t('problem.lost.desc')}</p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('problem.transparency.title')}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{t('problem.transparency.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUCIÓN SECTION */}
      <SolutionSection />

      {/* SEGMENTACIÓN SECTION */}
      <SegmentationSection />

      {/* CÓMO FUNCIONA SECTION */}
      <HowItWorksSection />

      {/* DIFERENCIADORES SECTION */}
      <DifferentiatorsSection />

      {/* RESULTADOS SECTION */}
      <ResultsSection />

      {/* PLANES SECTION */}
      <PlansSection />

      {/* CTA SECTION */}
      <CTASection />

      {/* FOOTER */}
      <footer id="contacto" className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 py-16 px-4 sm:px-6 lg:px-8 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-semibold text-white">Vivienda360</span>
              </div>
              <p className="text-sm text-gray-400 dark:text-gray-500">
                {t('footer.tagline')}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.product')}</h4>
              <ul className="space-y-3">
                <li><button className="text-sm hover:text-blue-400 transition-colors">{t('footer.features')}</button></li>
                <li><button className="text-sm hover:text-blue-400 transition-colors">{t('footer.plans')}</button></li>
                <li><button className="text-sm hover:text-blue-400 transition-colors">{t('footer.demo')}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.company')}</h4>
              <ul className="space-y-3">
                <li><button className="text-sm hover:text-blue-400 transition-colors">{t('footer.about')}</button></li>
                <li><button className="text-sm hover:text-blue-400 transition-colors">{t('footer.blog')}</button></li>
                <li><button className="text-sm hover:text-blue-400 transition-colors">{t('footer.support')}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">{t('footer.contact')}</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4" />
                  <span>contacto@vivienda360.pe</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4" />
                  <span>+51 999 888 777</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{language === 'es' ? 'Lima, Perú' : 'Lima, Peru'}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 dark:border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              {t('footer.copyright')}
            </p>
            <div className="flex gap-6">
              <button className="text-sm hover:text-blue-400 transition-colors">{t('footer.terms')}</button>
              <button className="text-sm hover:text-blue-400 transition-colors">{t('footer.privacy')}</button>
              <button className="text-sm hover:text-blue-400 transition-colors">{t('footer.cookies')}</button>
            </div>
            <div className="flex gap-4">
              <button className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
