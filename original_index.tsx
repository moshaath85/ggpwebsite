import { Link } from "react-router-dom";
import { ArrowRight, Shield, Building2, Home, Sparkles, Phone, Leaf, TrendingUp, Globe, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productCategories } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageContext";
import { useSiteContent } from "@/contexts/SiteContentContext";

export default function Index() {
  const { t, lang } = useLanguage();
  const { content } = useSiteContent();
  const { hero, stats: siteStats, marketSegments, vision2030, cta } = content;

  const segmentIcons = [Building2, Home, Building2, Home];

  const stats = siteStats.map((s) => ({
    value: s.value,
    label: lang === "ar" ? s.label_ar : s.label_en,
  }));

  return (
    <div className="min-h-screen bg-charcoal-dark">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={hero.heroImage}
            alt="Hero background"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/70 via-charcoal-dark/50 to-charcoal-dark" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-dark/80 via-transparent to-charcoal-dark/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-saudi-green/30 bg-saudi-green/10 mb-8 animate-fade-in">
            <Shield className="w-4 h-4 text-saudi-green" />
            <span className="text-saudi-green text-sm font-medium">
              {lang === "ar" ? hero.badge_ar : hero.badge_en}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            {lang === "ar" ? hero.title1_ar : hero.title1_en}
            <br />
            <span className="bg-gradient-to-r from-saudi-green via-saudi-green-light to-gold bg-clip-text text-transparent">
              {lang === "ar" ? hero.title2_ar : hero.title2_en}
            </span>
          </h1>

          <p className="text-white/60 text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
            {lang === "ar" ? hero.subtitle_ar : hero.subtitle_en}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up animation-delay-300">
            <Link to={hero.ctaLink}>
              <Button size="lg" className="bg-gradient-to-r from-saudi-green to-saudi-green-dark text-white font-semibold px-8 py-6 text-lg hover:opacity-90 transition-opacity">
                {lang === "ar" ? hero.ctaText_ar : hero.ctaText_en}
                <ArrowRight className="w-5 h-5 ms-2" />
              </Button>
            </Link>
            <a href={hero.secondaryCtaLink} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-gold/30 text-gold hover:bg-gold/10 px-8 py-6 text-lg">
                <Phone className="w-5 h-5 me-2" />
                {lang === "ar" ? hero.secondaryCtaText_ar : hero.secondaryCtaText_en}
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-saudi-green/30 transition-colors">
                <div className="text-2xl sm:text-3xl font-bold text-gold mb-1">{stat.value}</div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t.sections.products}
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            {t.sections.productsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productCategories.map((category) => (
            <Link
              key={category.id}
              to={`/products/${category.id}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-saudi-green/30 transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/90 via-charcoal-dark/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-saudi-green/20 text-saudi-green text-xs font-medium mb-3">
                  {category.subcategories.reduce((acc, sub) => acc + sub.families.length, 0)} {t.sections.families}
                </span>
                <h3 className="text-white text-xl font-semibold mb-2 group-hover:text-gold transition-colors">
                  {category.name}
                </h3>
                <p className="text-white/60 text-sm line-clamp-2">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Market Segments */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-charcoal-dark via-charcoal to-charcoal-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {t.sections.segments}
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              {t.sections.segmentsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {marketSegments.map((segment, idx) => {
              const Icon = segmentIcons[idx % segmentIcons.length];
              return (
                <Link
                  key={idx}
                  to={segment.path}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 hover:border-saudi-green/30 transition-all duration-500"
                >
                  <div className="absolute top-0 end-0 w-32 h-32 bg-saudi-green/5 rounded-full blur-3xl group-hover:bg-saudi-green/10 transition-colors" />
                  <Icon className="w-12 h-12 text-saudi-green mb-6" />
                  <h3 className="text-white text-2xl font-semibold mb-3 group-hover:text-gold transition-colors">
                    {lang === "ar" ? segment.title_ar : segment.title_en}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6">
                    {lang === "ar" ? segment.description_ar : segment.description_en}
                  </p>
                  <div className="flex items-center gap-2 text-saudi-green text-sm font-medium">
                    <span>{t.sections.learnMore}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision 2030 Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-saudi-green/30 bg-saudi-green/10 mb-6">
                <Leaf className="w-4 h-4 text-saudi-green" />
                <span className="text-saudi-green text-sm font-medium">Vision 2030</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {lang === "ar" ? vision2030.title_ar : vision2030.title_en}
              </h2>
              <p className="text-white/60 text-lg mb-8">
                {lang === "ar" ? vision2030.description_ar : vision2030.description_en}
              </p>
              <ul className="space-y-4">
                {(lang === "ar" ? vision2030.goals_ar : vision2030.goals_en).map((goal, idx) => {
                  const icons = [TrendingUp, Leaf, Globe, Award];
                  const GoalIcon = icons[idx % icons.length];
                  return (
                    <li key={idx} className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:border-saudi-green/20 transition-colors">
                      <GoalIcon className="w-5 h-5 text-saudi-green mt-0.5 shrink-0" />
                      <span className="text-white/70 text-sm">{goal}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <img
                src={vision2030.image}
                alt="Saudi Vision 2030"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-charcoal/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-3">{t.sections.partners}</h2>
          <p className="text-white/50 text-sm mb-10">{t.sections.partnersDesc}</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["3M™", "Windshield Skin", "Graphtec", "SASO Certified", "ISO 9001"].map((partner) => (
              <div key={partner} className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:border-gold/20 transition-colors">
                <span className="text-white/80 font-semibold text-sm">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative overflow-hidden rounded-3xl border border-saudi-green/20 bg-gradient-to-br from-saudi-green/10 via-charcoal-dark to-gold/5 p-12 sm:p-16">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-saudi-green/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <Sparkles className="w-12 h-12 text-gold mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {lang === "ar" ? cta.title_ar : cta.title_en}
              </h2>
              <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
                {lang === "ar" ? cta.description_ar : cta.description_en}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="https://wa.me/966503742870" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-saudi-green to-saudi-green-dark text-white font-semibold px-8">
                    <Phone className="w-5 h-5 me-2" />
                    {lang === "ar" ? cta.whatsappText_ar : cta.whatsappText_en}
                  </Button>
                </a>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-gold/30 text-gold hover:bg-gold/10 px-8">
                    {lang === "ar" ? cta.formText_ar : cta.formText_en}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}