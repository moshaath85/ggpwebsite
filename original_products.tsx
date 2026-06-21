import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { productCategories, getTotalProductCount } from "@/data/products";
import { Car, Building2, Shield, Palette, Leaf, Brush, Lightbulb, Building, Handshake, FileText } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Car, Building2, Shield, Palette, Leaf, Brush, Lightbulb, Building, Handshake, FileText
};

export default function Products() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {lang === "ar" ? "كتالوج المنتجات" : "Product Catalog"}
          </h1>
          <p className="text-lg text-white/60 max-w-3xl mx-auto">
            {lang === "ar"
              ? `استكشف مجموعتنا الكاملة من ${getTotalProductCount()} منتج عبر ${productCategories.length} فئات رئيسية`
              : `Explore our complete range of ${getTotalProductCount()} products across ${productCategories.length} main categories`}
          </p>
        </div>
      </section>

      {/* Category Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productCategories.filter(cat => cat.id !== "dealers" && cat.id !== "automotive").map((category) => {
            const IconComponent = iconMap[category.icon] || Building2;
            const productCount = category.subcategories.reduce(
              (acc, sub) => acc + sub.families.length, 0
            );
            const subcategoryCount = category.subcategories.length;

            return (
              <Link
                key={category.id}
                to={`/products/${category.id}`}
                className="group relative overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl hover:border-gold/30 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={lang === "ar" ? category.nameAr : category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <div className="w-10 h-10 rounded-lg bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-gold" />
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-saudi-green/80 backdrop-blur-sm text-white text-xs font-medium">
                      {productCount} {lang === "ar" ? "منتج" : "Products"}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white group-hover:text-gold transition-colors mb-2">
                    {lang === "ar" ? category.nameAr : category.name}
                  </h3>
                  <p className="text-sm text-white/50 line-clamp-2 mb-3">
                    {lang === "ar" ? category.descriptionAr : category.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-white/40">
                    <span>{subcategoryCount} {lang === "ar" ? "فئة فرعية" : "subcategories"}</span>
                    <span className="text-gold/60">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-16">
        <div className="bg-gradient-to-r from-saudi-green/10 to-gold/5 border border-saudi-green/20 rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-gold">{productCategories.length}</div>
              <div className="text-sm text-white/60 mt-1">{lang === "ar" ? "فئات رئيسية" : "Main Categories"}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold">
                {productCategories.reduce((acc, cat) => acc + cat.subcategories.length, 0)}
              </div>
              <div className="text-sm text-white/60 mt-1">{lang === "ar" ? "فئات فرعية" : "Subcategories"}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold">{getTotalProductCount()}</div>
              <div className="text-sm text-white/60 mt-1">{lang === "ar" ? "منتج" : "Products"}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold">140+</div>
              <div className="text-sm text-white/60 mt-1">{lang === "ar" ? "وثيقة فنية" : "Technical Documents"}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}