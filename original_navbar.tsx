import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Globe, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { useSiteContent } from "@/contexts/SiteContentContext";
import { productCategories } from "@/data/products";

interface NavDropdownItem {
  name: string;
  nameAr: string;
  path: string;
  children?: NavDropdownItem[];
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();
  const { content } = useSiteContent();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const headerSettings = content.header;
  const whatsappLink = `https://wa.me/${(headerSettings.whatsappNumber || "+966503742870").replace(/[^0-9]/g, '')}`;

  // Build navigation structure from product data
  const productNav: NavDropdownItem[] = productCategories
    .filter(cat => cat.id !== "dealers")
    .map(cat => ({
      name: cat.name,
      nameAr: cat.nameAr,
      path: `/products/${cat.id}`,
      children: cat.subcategories.map(sub => ({
        name: sub.name,
        nameAr: sub.nameAr,
        path: `/products/${cat.id}/${sub.id}`,
      }))
    }));

  const solutionsNav: NavDropdownItem[] = [
    { name: "Energy Efficiency", nameAr: "كفاءة الطاقة", path: "/solutions/energy" },
    { name: "Safety & Security", nameAr: "الأمان والحماية", path: "/solutions/safety" },
    { name: "Privacy & Glare", nameAr: "الخصوصية والوهج", path: "/solutions/privacy" },
    { name: "Decorative Refresh", nameAr: "التجديد الزخرفي", path: "/solutions/decorative" },
    { name: "Automotive", nameAr: "السيارات", path: "/solutions/automotive" },
    { name: "Graphics & Branding", nameAr: "الرسومات والعلامات", path: "/solutions/graphics" },
  ];

  const resourcesNav: NavDropdownItem[] = [
    { name: "Specifications", nameAr: "المواصفات", path: "/resources/specifications" },
    { name: "Brochures", nameAr: "الكتيبات", path: "/resources/brochures" },
    { name: "Warranties", nameAr: "الضمانات", path: "/resources/warranties" },
    { name: "FAQs", nameAr: "الأسئلة الشائعة", path: "/resources/faqs" },
    { name: "Standards", nameAr: "المعايير", path: "/resources/standards" },
    { name: "Document Library", nameAr: "مكتبة الوثائق", path: "/documents" },
  ];

  const dealersNav: NavDropdownItem[] = [
    { name: "Find an Installer", nameAr: "ابحث عن مركب", path: "/dealers/find" },
    { name: "Become a Dealer", nameAr: "كن وكيلاً", path: "/dealers/become" },
    { name: "Training", nameAr: "التدريب", path: "/dealers/training" },
    { name: "Partner Portal", nameAr: "بوابة الشركاء", path: "/dealers/partner" },
    { name: "Branches", nameAr: "الفروع", path: "/branches" },
  ];

  const mainNav = [
    { name: t.nav.home, nameAr: "الرئيسية", path: "/", dropdown: null, items: [] as NavDropdownItem[] },
    { name: lang === "ar" ? "المنتجات" : "Products", nameAr: "المنتجات", path: "/products", dropdown: "products", items: productNav },
    { name: lang === "ar" ? "الحلول" : "Solutions", nameAr: "الحلول", path: "/solutions", dropdown: "solutions", items: solutionsNav },
    { name: lang === "ar" ? "الموارد" : "Resources", nameAr: "الموارد", path: "/resources", dropdown: "resources", items: resourcesNav },
    { name: lang === "ar" ? "الوكلاء" : "Dealers", nameAr: "الوكلاء", path: "/dealers", dropdown: "dealers", items: dealersNav },
    { name: lang === "ar" ? "للمحترفين" : "Professionals", nameAr: "للمحترفين", path: "/professionals", dropdown: null, items: [] as NavDropdownItem[] },
    { name: t.nav.about, nameAr: "عن الشركة", path: "/about", dropdown: null, items: [] as NavDropdownItem[] },
    { name: t.nav.contact, nameAr: "اتصل بنا", path: "/contact", dropdown: null, items: [] as NavDropdownItem[] },
  ];

  const toggleLang = () => setLang(lang === "ar" ? "en" : "ar");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        setActiveSubmenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setActiveSubmenu(null);
    setMobileExpanded(null);
  }, [location.pathname]);

  const handleMouseEnter = (dropdown: string | null) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (dropdown) setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setActiveSubmenu(null);
    }, 200);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal-dark/95 backdrop-blur-xl border-b border-saudi-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-saudi-green to-saudi-green-dark flex items-center justify-center">
              <span className="text-white font-bold text-lg">{(headerSettings.logoText || "Golden Glass").charAt(0)}</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-semibold text-lg leading-tight">
                {lang === "ar" ? (headerSettings.logoSubtext_ar ? headerSettings.logoText : "جولدن جلاس") : (headerSettings.logoText || "Golden Glass")}
              </h1>
              <p className="text-gold/80 text-xs">
                {lang === "ar" ? (headerSettings.logoSubtext_ar || "الموزع المعتمد لـ 3M™") : (headerSettings.logoSubtext_en || "3M™ Authorized Distributor")}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5" ref={dropdownRef}>
            {mainNav.map((link) => (
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() => handleMouseEnter(link.dropdown)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={link.path}
                  className={`px-2.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 flex items-center gap-1 ${
                    location.pathname === link.path || (link.dropdown && location.pathname.startsWith(link.path))
                      ? "text-gold bg-gold/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-3 h-3" />}
                </Link>

                {/* Products Mega Menu */}
                {link.dropdown === "products" && activeDropdown === "products" && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-charcoal-dark/98 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-4 min-w-[700px] grid grid-cols-3 gap-2 z-50"
                    onMouseEnter={() => handleMouseEnter("products")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {productNav.map((cat) => (
                      <div
                        key={cat.path}
                        className="relative"
                        onMouseEnter={() => setActiveSubmenu(cat.path)}
                        onMouseLeave={() => setActiveSubmenu(null)}
                      >
                        <Link
                          to={cat.path}
                          className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/5 transition-all"
                        >
                          <span>{lang === "ar" ? cat.nameAr : cat.name}</span>
                          {cat.children && cat.children.length > 0 && (
                            <ChevronRight className="w-3 h-3 opacity-50" />
                          )}
                        </Link>

                        {activeSubmenu === cat.path && cat.children && cat.children.length > 0 && (
                          <div className="absolute left-full top-0 ml-1 bg-charcoal-dark/98 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-2 min-w-[250px] z-50">
                            {cat.children.map((sub) => (
                              <Link
                                key={sub.path}
                                to={sub.path}
                                className="block px-3 py-2 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
                              >
                                {lang === "ar" ? sub.nameAr : sub.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Solutions Dropdown */}
                {link.dropdown === "solutions" && activeDropdown === "solutions" && (
                  <div
                    className="absolute top-full left-0 mt-1 bg-charcoal-dark/98 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-3 min-w-[220px] z-50"
                    onMouseEnter={() => handleMouseEnter("solutions")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {solutionsNav.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/5 transition-all"
                      >
                        {lang === "ar" ? item.nameAr : item.name}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Resources Dropdown */}
                {link.dropdown === "resources" && activeDropdown === "resources" && (
                  <div
                    className="absolute top-full left-0 mt-1 bg-charcoal-dark/98 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-3 min-w-[220px] z-50"
                    onMouseEnter={() => handleMouseEnter("resources")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {resourcesNav.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/5 transition-all"
                      >
                        {lang === "ar" ? item.nameAr : item.name}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Dealers Dropdown */}
                {link.dropdown === "dealers" && activeDropdown === "dealers" && (
                  <div
                    className="absolute top-full left-0 mt-1 bg-charcoal-dark/98 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-3 min-w-[220px] z-50"
                    onMouseEnter={() => handleMouseEnter("dealers")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {dealersNav.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-3 py-2 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/5 transition-all"
                      >
                        {lang === "ar" ? item.nameAr : item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Language */}
          <div className="hidden lg:flex items-center gap-3">
            {headerSettings.showLanguageToggle !== false && (
              <button
                onClick={toggleLang}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-medium"
              >
                <Globe className="w-4 h-4" />
                {t.nav.language}
              </button>
            )}
            {headerSettings.showWhatsappButton !== false && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-gradient-to-r from-saudi-green to-saudi-green-dark text-white font-semibold hover:opacity-90 transition-opacity">
                  <Phone className="w-4 h-4 me-2" />
                  {t.nav.getQuote}
                </Button>
              </a>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white/70 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-charcoal-dark/98 backdrop-blur-xl border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {mainNav.map((link) => (
              <div key={link.path}>
                <div className="flex items-center">
                  <Link
                    to={link.path}
                    className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      location.pathname === link.path
                        ? "text-gold bg-gold/10"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && link.items.length > 0 && (
                    <button
                      onClick={() => setMobileExpanded(mobileExpanded === link.dropdown ? null : link.dropdown)}
                      className="p-3 text-white/50 hover:text-white"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === link.dropdown ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {link.dropdown && mobileExpanded === link.dropdown && link.items.length > 0 && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-3">
                    {link.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-3 py-2 rounded-lg text-xs font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all"
                      >
                        {lang === "ar" ? item.nameAr : item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Language + CTA */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              {headerSettings.showLanguageToggle !== false && (
                <button
                  onClick={toggleLang}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-medium w-full"
                >
                  <Globe className="w-4 h-4" />
                  {t.nav.language}
                </button>
              )}
              {headerSettings.showWhatsappButton !== false && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-gradient-to-r from-saudi-green to-saudi-green-dark text-white font-semibold">
                    <Phone className="w-4 h-4 me-2" />
                    {t.nav.getQuote}
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}