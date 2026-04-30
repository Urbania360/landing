import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  es: {
    // Header
    'nav.solution': 'Solución',
    'nav.howItWorks': 'Cómo funciona',
    'nav.benefits': 'Beneficios',
    'nav.plans': 'Planes',
    'nav.contact': 'Contacto',
    'nav.requestDemo': 'Solicitar demo',

    // Hero
    'hero.badge': 'Diseñado para el sistema financiero peruano',
    'hero.title': 'Cierra más ventas inmobiliarias con simulaciones hipotecarias claras',
    'hero.subtitle': 'Vivienda360 permite a inmobiliarias y constructoras simular, explicar y gestionar créditos hipotecarios bajo normativa peruana, sin depender del banco.',
    'hero.requestDemo': 'Solicitar demo',
    'hero.seeHowWorks': 'Ver cómo funciona',
    'hero.mivivienda': 'Compatible con MiVivienda',
    'hero.sbs': 'Normativa SBS',
    'hero.mockup.title': 'Simulador de Crédito',
    'hero.mockup.status': 'Activo',
    'hero.mockup.amount': 'Monto del crédito',
    'hero.mockup.monthlyPayment': 'Cuota mensual',
    'hero.mockup.progress': 'Progreso del crédito',
    'hero.mockup.year': 'Año',
    'hero.mockup.of': 'de',
    'hero.mockup.capital': 'Capital',
    'hero.mockup.interest': 'Interés',

    // Problem
    'problem.title': 'El problema en la venta de viviendas no es la oferta...',
    'problem.subtitle': 'es el financiamiento',
    'problem.confusion.title': 'Confusión financiera',
    'problem.confusion.desc': 'Clientes no entienden su crédito y pierden confianza en el proceso',
    'problem.time.title': 'Tiempo perdido',
    'problem.time.desc': 'Simulaciones manuales lentas que retrasan el cierre de ventas',
    'problem.lost.title': 'Ventas caídas',
    'problem.lost.desc': 'Dependencia total del banco para explicar el financiamiento',
    'problem.transparency.title': 'Falta de transparencia',
    'problem.transparency.desc': 'Procesos poco claros que generan desconfianza en el comprador',

    // Solution
    'solution.title': 'Una plataforma diseñada para vender,',
    'solution.subtitle': 'no solo calcular cuotas',
    'solution.simulation.title': 'Simulación avanzada',
    'solution.simulation.desc': 'Método francés automático con TEA, TNA, TCEA y periodos de gracia',
    'solution.simulation.calc': 'Cálculo automático de cuotas',
    'solution.simulation.grace': 'Periodos de gracia total y parcial',
    'solution.simulation.currency': 'Soporte multi-moneda (USD/PEN)',
    'solution.visualization.title': 'Visualización clara',
    'solution.visualization.desc': 'Gráficos y tablas que el cliente entiende al instante',
    'solution.visualization.table': 'Tabla de amortización detallada',
    'solution.visualization.charts': 'Gráficos de evolución de deuda',
    'solution.visualization.comparison': 'Comparación capital vs interés',
    'solution.clients.title': 'Gestión de clientes',
    'solution.clients.desc': 'Perfil financiero completo y capacidad de pago real',
    'solution.clients.data': 'Datos socioeconómicos',
    'solution.clients.history': 'Historial de simulaciones',
    'solution.clients.capacity': 'Análisis de capacidad de pago',
    'solution.properties.title': 'Gestión de propiedades',
    'solution.properties.desc': 'Control total de unidades inmobiliarias y proyectos',
    'solution.properties.catalog': 'Catálogo de propiedades',
    'solution.properties.linking': 'Vinculación con créditos',
    'solution.properties.availability': 'Gestión de disponibilidad',
    'solution.tracking.title': 'Seguimiento inteligente',
    'solution.tracking.desc': 'Alertas y recomendaciones automáticas',
    'solution.tracking.reminders': 'Recordatorios de seguimiento',
    'solution.tracking.alerts': 'Alertas de oportunidades',
    'solution.tracking.recommendations': 'Recomendaciones de reestructuración',
    'solution.compliance.title': '100% Normativa SBS',
    'solution.compliance.desc': 'Compatible con MiVivienda y regulaciones peruanas',
    'solution.compliance.more': 'Ver más',

    // Segmentation
    'segment.constructoras.title': 'Para Constructoras',
    'segment.constructoras.subtitle': 'Controla el financiamiento de tus proyectos y mejora la conversión de ventas',
    'segment.constructoras.integration': 'Integración con proyectos',
    'segment.constructoras.integration.desc': 'Gestiona múltiples unidades y simula escenarios',
    'segment.constructoras.support': 'Apoyo al equipo comercial',
    'segment.constructoras.support.desc': 'Herramientas para cerrar ventas más rápido',
    'segment.constructoras.planning': 'Planificación financiera',
    'segment.constructoras.planning.desc': 'Proyecta flujos de caja y financiamiento',
    'segment.inmobiliarias.title': 'Para Inmobiliarias',
    'segment.inmobiliarias.subtitle': 'Convierte más clientes mostrando escenarios claros y confiables',
    'segment.inmobiliarias.simulation': 'Simulación en vivo',
    'segment.inmobiliarias.simulation.desc': 'Calcula créditos frente al cliente en tiempo real',
    'segment.inmobiliarias.trust': 'Mayor confianza',
    'segment.inmobiliarias.trust.desc': 'Presenta información clara y transparente',
    'segment.inmobiliarias.decisions': 'Decisiones rápidas',
    'segment.inmobiliarias.decisions.desc': 'Reduce el ciclo de venta significativamente',

    // How it works
    'howItWorks.title': 'Así funciona Vivienda360',
    'howItWorks.subtitle': 'Simple, rápido y efectivo',
    'howItWorks.step1.title': 'Registras cliente',
    'howItWorks.step1.desc': 'Ingresas datos personales y financieros básicos',
    'howItWorks.step2.title': 'Configuras crédito',
    'howItWorks.step2.desc': 'Monto, tasa, plazo y tipo de gracia',
    'howItWorks.step3.title': 'Generas simulación',
    'howItWorks.step3.desc': 'Cálculo automático en segundos',
    'howItWorks.step4.title': 'Presentas al cliente',
    'howItWorks.step4.desc': 'Visualización clara y comprensible',
    'howItWorks.step5.title': 'Das seguimiento',
    'howItWorks.step5.desc': 'Alertas y recordatorios automáticos',

    // Differentiators
    'diff.title': 'Diseñado para el mercado peruano',
    'diff.subtitle': 'Lo que nos hace diferentes',
    'diff.sbs.title': 'Adaptado a normativa SBS',
    'diff.sbs.desc': 'Cumple con todas las regulaciones del sistema financiero peruano',
    'diff.mivivienda.title': 'Compatible con MiVivienda',
    'diff.mivivienda.desc': 'Soporte completo para el Nuevo Crédito MiVivienda',
    'diff.tcea.title': 'TCEA real incluida',
    'diff.tcea.desc': 'No estimaciones básicas, cálculo preciso del costo total',
    'diff.grace.title': 'Periodos de gracia reales',
    'diff.grace.desc': 'Manejo correcto de gracia total y parcial',
    'diff.integration.title': 'Integración cliente + inmueble',
    'diff.integration.desc': 'Gestión unificada de todas las variables del negocio',
    'diff.updates.title': 'Actualizaciones constantes',
    'diff.updates.desc': 'Siempre al día con cambios normativos',

    // Results
    'results.title': 'Lo que puedes lograr con Vivienda360',
    'results.more.title': 'Más cierres',
    'results.more.desc': 'Mayor tasa de conversión de ventas',
    'results.less.title': 'Menos tiempo',
    'results.less.desc': 'Reduce el ciclo de decisión del cliente',
    'results.better.title': 'Mejor comprensión',
    'results.better.desc': 'Clientes que entienden su crédito',
    'results.transparency.title': 'Transparencia',
    'results.transparency.desc': 'Confianza total en el proceso',

    // Plans
    'plans.title': 'Planes adaptados a tu negocio',
    'plans.subtitle': 'Elige el plan que mejor se ajuste a tus necesidades',
    'plans.inmobiliarias.title': 'Inmobiliarias',
    'plans.inmobiliarias.subtitle': 'Para equipos comerciales ágiles',
    'plans.inmobiliarias.feat1': 'Hasta 50 clientes activos',
    'plans.inmobiliarias.feat2': 'Simulaciones ilimitadas',
    'plans.inmobiliarias.feat3': 'Soporte por email',
    'plans.inmobiliarias.cta': 'Cotizar',
    'plans.constructoras.title': 'Constructoras',
    'plans.constructoras.subtitle': 'Para proyectos inmobiliarios',
    'plans.constructoras.badge': 'Más popular',
    'plans.constructoras.feat1': 'Clientes ilimitados',
    'plans.constructoras.feat2': 'Gestión de proyectos',
    'plans.constructoras.feat3': 'Múltiples usuarios',
    'plans.constructoras.feat4': 'Soporte prioritario',
    'plans.constructoras.cta': 'Cotizar',
    'plans.custom.title': 'Personalizado',
    'plans.custom.subtitle': 'Para necesidades específicas',
    'plans.custom.feat1': 'Todo incluido',
    'plans.custom.feat2': 'Integraciones personalizadas',
    'plans.custom.feat3': 'Soporte dedicado',
    'plans.custom.cta': 'Contactar',

    // CTA
    'cta.title': 'Empieza a cerrar más ventas con decisiones financieras claras',
    'cta.subtitle': 'Únete a las inmobiliarias y constructoras que ya están transformando su proceso de ventas',
    'cta.demo': 'Solicitar demo gratuita',
    'cta.advisor': 'Hablar con asesor',

    // Footer
    'footer.tagline': 'La plataforma de simulación hipotecaria diseñada para el mercado peruano',
    'footer.product': 'Producto',
    'footer.features': 'Características',
    'footer.plans': 'Planes',
    'footer.demo': 'Demo',
    'footer.company': 'Empresa',
    'footer.about': 'Nosotros',
    'footer.blog': 'Blog',
    'footer.support': 'Soporte',
    'footer.contact': 'Contacto',
    'footer.copyright': '© 2026 Vivienda360. Todos los derechos reservados.',
    'footer.terms': 'Términos',
    'footer.privacy': 'Privacidad',
    'footer.cookies': 'Cookies',
  },
  en: {
    // Header
    'nav.solution': 'Solution',
    'nav.howItWorks': 'How it works',
    'nav.benefits': 'Benefits',
    'nav.plans': 'Plans',
    'nav.contact': 'Contact',
    'nav.requestDemo': 'Request demo',

    // Hero
    'hero.badge': 'Designed for the Peruvian financial system',
    'hero.title': 'Close more real estate sales with clear mortgage simulations',
    'hero.subtitle': 'Vivienda360 enables real estate agencies and developers to simulate, explain and manage mortgage loans under Peruvian regulations, without depending on the bank.',
    'hero.requestDemo': 'Request demo',
    'hero.seeHowWorks': 'See how it works',
    'hero.mivivienda': 'MiVivienda compatible',
    'hero.sbs': 'SBS compliant',
    'hero.mockup.title': 'Credit Simulator',
    'hero.mockup.status': 'Active',
    'hero.mockup.amount': 'Loan amount',
    'hero.mockup.monthlyPayment': 'Monthly payment',
    'hero.mockup.progress': 'Loan progress',
    'hero.mockup.year': 'Year',
    'hero.mockup.of': 'of',
    'hero.mockup.capital': 'Principal',
    'hero.mockup.interest': 'Interest',

    // Problem
    'problem.title': 'The problem in home sales is not the supply...',
    'problem.subtitle': 'it\'s the financing',
    'problem.confusion.title': 'Financial confusion',
    'problem.confusion.desc': 'Clients don\'t understand their credit and lose confidence in the process',
    'problem.time.title': 'Time wasted',
    'problem.time.desc': 'Slow manual simulations that delay sales closing',
    'problem.lost.title': 'Lost sales',
    'problem.lost.desc': 'Total dependence on the bank to explain financing',
    'problem.transparency.title': 'Lack of transparency',
    'problem.transparency.desc': 'Unclear processes that generate distrust in the buyer',

    // Solution
    'solution.title': 'A platform designed to sell,',
    'solution.subtitle': 'not just calculate payments',
    'solution.simulation.title': 'Advanced simulation',
    'solution.simulation.desc': 'Automatic French method with TEA, TNA, TCEA and grace periods',
    'solution.simulation.calc': 'Automatic payment calculation',
    'solution.simulation.grace': 'Total and partial grace periods',
    'solution.simulation.currency': 'Multi-currency support (USD/PEN)',
    'solution.visualization.title': 'Clear visualization',
    'solution.visualization.desc': 'Charts and tables that clients understand instantly',
    'solution.visualization.table': 'Detailed amortization table',
    'solution.visualization.charts': 'Debt evolution charts',
    'solution.visualization.comparison': 'Principal vs interest comparison',
    'solution.clients.title': 'Client management',
    'solution.clients.desc': 'Complete financial profile and real payment capacity',
    'solution.clients.data': 'Socioeconomic data',
    'solution.clients.history': 'Simulation history',
    'solution.clients.capacity': 'Payment capacity analysis',
    'solution.properties.title': 'Property management',
    'solution.properties.desc': 'Total control of real estate units and projects',
    'solution.properties.catalog': 'Property catalog',
    'solution.properties.linking': 'Credit linking',
    'solution.properties.availability': 'Availability management',
    'solution.tracking.title': 'Smart tracking',
    'solution.tracking.desc': 'Automatic alerts and recommendations',
    'solution.tracking.reminders': 'Follow-up reminders',
    'solution.tracking.alerts': 'Opportunity alerts',
    'solution.tracking.recommendations': 'Restructuring recommendations',
    'solution.compliance.title': '100% SBS Compliant',
    'solution.compliance.desc': 'Compatible with MiVivienda and Peruvian regulations',
    'solution.compliance.more': 'Learn more',

    // Segmentation
    'segment.constructoras.title': 'For Developers',
    'segment.constructoras.subtitle': 'Control project financing and improve sales conversion',
    'segment.constructoras.integration': 'Project integration',
    'segment.constructoras.integration.desc': 'Manage multiple units and simulate scenarios',
    'segment.constructoras.support': 'Sales team support',
    'segment.constructoras.support.desc': 'Tools to close sales faster',
    'segment.constructoras.planning': 'Financial planning',
    'segment.constructoras.planning.desc': 'Project cash flows and financing',
    'segment.inmobiliarias.title': 'For Real Estate Agencies',
    'segment.inmobiliarias.subtitle': 'Convert more clients by showing clear and reliable scenarios',
    'segment.inmobiliarias.simulation': 'Live simulation',
    'segment.inmobiliarias.simulation.desc': 'Calculate credits in front of the client in real time',
    'segment.inmobiliarias.trust': 'Greater trust',
    'segment.inmobiliarias.trust.desc': 'Present clear and transparent information',
    'segment.inmobiliarias.decisions': 'Fast decisions',
    'segment.inmobiliarias.decisions.desc': 'Significantly reduce the sales cycle',

    // How it works
    'howItWorks.title': 'How Vivienda360 works',
    'howItWorks.subtitle': 'Simple, fast and effective',
    'howItWorks.step1.title': 'Register client',
    'howItWorks.step1.desc': 'Enter basic personal and financial data',
    'howItWorks.step2.title': 'Configure credit',
    'howItWorks.step2.desc': 'Amount, rate, term and grace type',
    'howItWorks.step3.title': 'Generate simulation',
    'howItWorks.step3.desc': 'Automatic calculation in seconds',
    'howItWorks.step4.title': 'Present to client',
    'howItWorks.step4.desc': 'Clear and understandable visualization',
    'howItWorks.step5.title': 'Follow up',
    'howItWorks.step5.desc': 'Automatic alerts and reminders',

    // Differentiators
    'diff.title': 'Designed for the Peruvian market',
    'diff.subtitle': 'What makes us different',
    'diff.sbs.title': 'Adapted to SBS regulations',
    'diff.sbs.desc': 'Complies with all Peruvian financial system regulations',
    'diff.mivivienda.title': 'MiVivienda compatible',
    'diff.mivivienda.desc': 'Full support for the New MiVivienda Credit',
    'diff.tcea.title': 'Real TCEA included',
    'diff.tcea.desc': 'No basic estimates, precise total cost calculation',
    'diff.grace.title': 'Real grace periods',
    'diff.grace.desc': 'Correct handling of total and partial grace',
    'diff.integration.title': 'Client + property integration',
    'diff.integration.desc': 'Unified management of all business variables',
    'diff.updates.title': 'Constant updates',
    'diff.updates.desc': 'Always up to date with regulatory changes',

    // Results
    'results.title': 'What you can achieve with Vivienda360',
    'results.more.title': 'More closings',
    'results.more.desc': 'Higher sales conversion rate',
    'results.less.title': 'Less time',
    'results.less.desc': 'Reduce client decision cycle',
    'results.better.title': 'Better understanding',
    'results.better.desc': 'Clients who understand their credit',
    'results.transparency.title': 'Transparency',
    'results.transparency.desc': 'Total confidence in the process',

    // Plans
    'plans.title': 'Plans adapted to your business',
    'plans.subtitle': 'Choose the plan that best suits your needs',
    'plans.inmobiliarias.title': 'Real Estate',
    'plans.inmobiliarias.subtitle': 'For agile sales teams',
    'plans.inmobiliarias.feat1': 'Up to 50 active clients',
    'plans.inmobiliarias.feat2': 'Unlimited simulations',
    'plans.inmobiliarias.feat3': 'Email support',
    'plans.inmobiliarias.cta': 'Get quote',
    'plans.constructoras.title': 'Developers',
    'plans.constructoras.subtitle': 'For real estate projects',
    'plans.constructoras.badge': 'Most popular',
    'plans.constructoras.feat1': 'Unlimited clients',
    'plans.constructoras.feat2': 'Project management',
    'plans.constructoras.feat3': 'Multiple users',
    'plans.constructoras.feat4': 'Priority support',
    'plans.constructoras.cta': 'Get quote',
    'plans.custom.title': 'Custom',
    'plans.custom.subtitle': 'For specific needs',
    'plans.custom.feat1': 'Everything included',
    'plans.custom.feat2': 'Custom integrations',
    'plans.custom.feat3': 'Dedicated support',
    'plans.custom.cta': 'Contact us',

    // CTA
    'cta.title': 'Start closing more sales with clear financial decisions',
    'cta.subtitle': 'Join the real estate agencies and developers who are already transforming their sales process',
    'cta.demo': 'Request free demo',
    'cta.advisor': 'Talk to advisor',

    // Footer
    'footer.tagline': 'The mortgage simulation platform designed for the Peruvian market',
    'footer.product': 'Product',
    'footer.features': 'Features',
    'footer.plans': 'Plans',
    'footer.demo': 'Demo',
    'footer.company': 'Company',
    'footer.about': 'About',
    'footer.blog': 'Blog',
    'footer.support': 'Support',
    'footer.contact': 'Contact',
    'footer.copyright': '© 2026 Vivienda360. All rights reserved.',
    'footer.terms': 'Terms',
    'footer.privacy': 'Privacy',
    'footer.cookies': 'Cookies',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('vivienda360-language');
    return (stored as Language) || 'es';
  });

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('vivienda360-language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
