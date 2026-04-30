import {
  Building2, Home, CheckCircle2, Users, Calculator, BarChart3, MessageSquare, Bell,
  Shield, Clock, TrendingUp, Target, ArrowRight
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function SegmentationSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white dark:bg-gray-900 p-10 rounded-2xl border-2 border-blue-600 dark:border-blue-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 opacity-5 rounded-bl-full"></div>
            <div className="relative">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('segment.constructoras.title')}</h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                {t('segment.constructoras.subtitle')}
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{t('segment.constructoras.integration')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('segment.constructoras.integration.desc')}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{t('segment.constructoras.support')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('segment.constructoras.support.desc')}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{t('segment.constructoras.planning')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('segment.constructoras.planning.desc')}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 p-10 rounded-2xl border-2 border-green-600 dark:border-green-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-600 opacity-5 rounded-bl-full"></div>
            <div className="relative">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('segment.inmobiliarias.title')}</h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                {t('segment.inmobiliarias.subtitle')}
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{t('segment.inmobiliarias.simulation')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('segment.inmobiliarias.simulation.desc')}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{t('segment.inmobiliarias.trust')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('segment.inmobiliarias.trust.desc')}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{t('segment.inmobiliarias.decisions')}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('segment.inmobiliarias.decisions.desc')}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section id="como-funciona" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('howItWorks.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t('howItWorks.subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
              <Users className="w-10 h-10 text-white" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">1</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('howItWorks.step1.title')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('howItWorks.step1.desc')}</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
              <Calculator className="w-10 h-10 text-white" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">2</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('howItWorks.step2.title')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('howItWorks.step2.desc')}</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
              <BarChart3 className="w-10 h-10 text-white" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">3</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('howItWorks.step3.title')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('howItWorks.step3.desc')}</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
              <MessageSquare className="w-10 h-10 text-white" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">4</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('howItWorks.step4.title')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('howItWorks.step4.desc')}</p>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
              <Bell className="w-10 h-10 text-white" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">5</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('howItWorks.step5.title')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('howItWorks.step5.desc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DifferentiatorsSection() {
  const { t } = useLanguage();

  return (
    <section id="beneficios" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-900 text-white transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('diff.title')}
          </h2>
          <p className="text-xl text-blue-100">{t('diff.subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
            <Shield className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-3">{t('diff.sbs.title')}</h3>
            <p className="text-blue-100">{t('diff.sbs.desc')}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
            <CheckCircle2 className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-3">{t('diff.mivivienda.title')}</h3>
            <p className="text-blue-100">{t('diff.mivivienda.desc')}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
            <Calculator className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-3">{t('diff.tcea.title')}</h3>
            <p className="text-blue-100">{t('diff.tcea.desc')}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
            <Clock className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-3">{t('diff.grace.title')}</h3>
            <p className="text-blue-100">{t('diff.grace.desc')}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
            <Building2 className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-3">{t('diff.integration.title')}</h3>
            <p className="text-blue-100">{t('diff.integration.desc')}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
            <TrendingUp className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-semibold mb-3">{t('diff.updates.title')}</h3>
            <p className="text-blue-100">{t('diff.updates.desc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResultsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('results.title')}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-8 rounded-2xl text-center border border-blue-200 dark:border-blue-800">
            <TrendingUp className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-2">{t('results.more.title')}</h3>
            <p className="text-blue-700 dark:text-blue-400">{t('results.more.desc')}</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-8 rounded-2xl text-center border border-green-200 dark:border-green-800">
            <Clock className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-900 dark:text-green-300 mb-2">{t('results.less.title')}</h3>
            <p className="text-green-700 dark:text-green-400">{t('results.less.desc')}</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-8 rounded-2xl text-center border border-purple-200 dark:border-purple-800">
            <BarChart3 className="w-12 h-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-300 mb-2">{t('results.better.title')}</h3>
            <p className="text-purple-700 dark:text-purple-400">{t('results.better.desc')}</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-8 rounded-2xl text-center border border-orange-200 dark:border-orange-800">
            <Shield className="w-12 h-12 text-orange-600 dark:text-orange-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-300 mb-2">{t('results.transparency.title')}</h3>
            <p className="text-orange-700 dark:text-orange-400">{t('results.transparency.desc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PlansSection() {
  const { t } = useLanguage();

  return (
    <section id="planes" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('plans.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t('plans.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-600 dark:hover:border-blue-400 transition-all hover:shadow-xl">
            <div className="mb-6">
              <Home className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('plans.inmobiliarias.title')}</h3>
              <p className="text-gray-600 dark:text-gray-400">{t('plans.inmobiliarias.subtitle')}</p>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('plans.inmobiliarias.feat1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('plans.inmobiliarias.feat2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('plans.inmobiliarias.feat3')}</span>
              </li>
            </ul>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
              {t('plans.inmobiliarias.cta')}
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 p-8 rounded-2xl border-2 border-blue-600 text-white relative overflow-hidden scale-105">
            <div className="absolute top-4 right-4 bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-xs font-semibold">
              {t('plans.constructoras.badge')}
            </div>
            <div className="mb-6">
              <Building2 className="w-10 h-10 mb-4" />
              <h3 className="text-2xl font-bold mb-2">{t('plans.constructoras.title')}</h3>
              <p className="text-blue-100">{t('plans.constructoras.subtitle')}</p>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{t('plans.constructoras.feat1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{t('plans.constructoras.feat2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{t('plans.constructoras.feat3')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{t('plans.constructoras.feat4')}</span>
              </li>
            </ul>
            <button className="w-full bg-white text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
              {t('plans.constructoras.cta')}
            </button>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-600 dark:hover:border-blue-400 transition-all hover:shadow-xl">
            <div className="mb-6">
              <Target className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('plans.custom.title')}</h3>
              <p className="text-gray-600 dark:text-gray-400">{t('plans.custom.subtitle')}</p>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('plans.custom.feat1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('plans.custom.feat2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('plans.custom.feat3')}</span>
              </li>
            </ul>
            <button className="w-full border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 py-3 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
              {t('plans.custom.cta')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-black dark:to-gray-900 text-white transition-colors">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-bold mb-6">
          {t('cta.title')}
        </h2>
        <p className="text-xl text-gray-300 dark:text-gray-400 mb-12">
          {t('cta.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 text-white px-10 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2">
            {t('cta.demo')}
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="border-2 border-white text-white px-10 py-4 rounded-lg hover:bg-white hover:text-gray-900 transition-colors text-lg flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5" />
            {t('cta.advisor')}
          </button>
        </div>
      </div>
    </section>
  );
}
