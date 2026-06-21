import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useSiteContent } from "@/contexts/SiteContentContext";

export default function Footer() {
  const { lang, t } = useLanguage();
  const { content } = useSiteContent();
  const { footer } = content;

  return (
    <footer className="bg-charcoal-dark border-t border-saudi-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-saudi-green to-saudi-green-dark flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">
                  {lang === "ar" ? "جولدن جلاس" : "Golden Glass"}
                </h3>
                <p className="text-gold/80 text-xs">
                  {lang === "ar" ? "الموزع المعتمد لـ 3M™" : "3M™ Authorized Distributor"}
                </p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              {lang === "ar" ? footer.description_ar : footer.description_en}
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-gold font-semibold mb-4">{t.footer.products}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products/automotive" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "أفلام السيارات" : "Automotive Films"}
                </Link>
              </li>
              <li>
                <Link to="/products/architectural" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "المنتجات المعمارية" : "Architectural Films"}
                </Link>
              </li>
              <li>
                <Link to="/products/safety-security" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "السلامة والأمان" : "Safety & Security"}
                </Link>
              </li>
              <li>
                <Link to="/products/decorative" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "الأفلام الزخرفية" : "Decorative Films"}
                </Link>
              </li>
              <li>
                <Link to="/products/energy-environment" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "الطاقة والبيئة" : "Energy & Environment"}
                </Link>
              </li>
              <li>
                <Link to="/products/graphics-branding" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "الرسومات والعلامات" : "Graphics & Branding"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-gold font-semibold mb-4">{t.footer.solutions}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/solutions/energy" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "كفاءة الطاقة" : "Energy Efficiency"}
                </Link>
              </li>
              <li>
                <Link to="/solutions/safety" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "الأمان والحماية" : "Safety & Security"}
                </Link>
              </li>
              <li>
                <Link to="/solutions/privacy" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "الخصوصية" : "Privacy & Glare"}
                </Link>
              </li>
              <li>
                <Link to="/solutions/decorative" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "التجديد الزخرفي" : "Decorative Refresh"}
                </Link>
              </li>
              <li>
                <Link to="/solutions/automotive" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "حلول السيارات" : "Automotive Solutions"}
                </Link>
              </li>
              <li>
                <Link to="/solutions/graphics" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "الرسومات" : "Graphics & Branding"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Dealers */}
          <div>
            <h4 className="text-gold font-semibold mb-4">
              {lang === "ar" ? "الموارد والوكلاء" : "Resources & Dealers"}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/resources" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "مركز الموارد" : "Resource Center"}
                </Link>
              </li>
              <li>
                <Link to="/documents" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "مكتبة الوثائق" : "Document Library"}
                </Link>
              </li>
              <li>
                <Link to="/dealers/find" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "ابحث عن مركب" : "Find an Installer"}
                </Link>
              </li>
              <li>
                <Link to="/dealers/become" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "كن وكيلاً" : "Become a Dealer"}
                </Link>
              </li>
              <li>
                <Link to="/dealers/training" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "التدريب" : "Training"}
                </Link>
              </li>
              <li>
                <Link to="/professionals" className="text-white/50 hover:text-gold text-sm transition-colors">
                  {lang === "ar" ? "للمحترفين" : "For Professionals"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-semibold mb-4">{t.footer.contact}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-saudi-green shrink-0" />
                <a href={`tel:${footer.phone}`} className="text-white/50 hover:text-gold text-sm transition-colors">
                  {footer.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-saudi-green shrink-0" />
                <a href={`mailto:${footer.email}`} className="text-white/50 hover:text-gold text-sm transition-colors">
                  {footer.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-saudi-green shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm">
                  {lang === "ar" ? footer.address_ar : footer.address_en}
                </span>
              </li>
            </ul>
            <div className="mt-4 space-y-2">
              <Link to="/branches" className="block text-white/50 hover:text-gold text-sm transition-colors">
                {lang === "ar" ? "فروعنا" : "Our Branches"}
              </Link>
              <Link to="/about" className="block text-white/50 hover:text-gold text-sm transition-colors">
                {lang === "ar" ? "عن الشركة" : "About Us"}
              </Link>
              <Link to="/contact" className="block text-white/50 hover:text-gold text-sm transition-colors">
                {lang === "ar" ? "اتصل بنا" : "Contact Us"}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            {lang === "ar" ? footer.copyrightText_ar : footer.copyrightText_en}
          </p>
          <div className="flex items-center gap-4">
            <p className="text-white/30 text-xs">
              {lang === "ar" ? footer.trademarkText_ar : footer.trademarkText_en}
            </p>
            <Link to="/admin" className="text-white/20 hover:text-white/40 text-xs transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}