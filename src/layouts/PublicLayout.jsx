import { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { useAdminData } from "../context/AdminDataContext";
import { companyConfig } from "../data/config";

export default function PublicLayout() {
  const location = useLocation();
  const { data } = useAdminData();
  // company name comes from context data (editable now)
  const companyName = data.company_name || companyConfig.company_name;
  const appearance = data.appearance || {};
  const logoUrl = appearance.logo_url;

  // update favicon if custom icon provided
  useEffect(() => {
    const link = document.querySelector('link[rel="icon"]');
    if (link) {
      link.href = appearance.icon_url || "/vite.svg";
    }
  }, [appearance.icon_url]);

  const navItems = [
    { path: "/", label: "Beranda" },
    { path: "/tentang", label: "Tentang Kami" },
    { path: "/program", label: "Program" },
    { path: "/laporan", label: "Laporan" },
    { path: "/siaran-pers", label: "Siaran Pers" },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link
              to="/"
              className="flex items-center gap-3 group"
            >
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={companyName}
                  className="w-11 h-11 rounded-2xl object-cover"
                />
              ) : (
                <span className="box-content w-11 h-11 rounded-2xl bg-neutral-900 flex items-center justify-center text-white font-bold text-lg group-hover:bg-amber-600 transition-colors duration-300">
                  B
                </span>
              )}
              <span className="font-semibold text-xl text-neutral-900 tracking-tight">
                {companyName}
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl hover:bg-neutral-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-neutral-100">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium ${
                      location.pathname === item.path
                        ? "bg-neutral-900 text-white"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>

      <main className="pt-20">
        <Outlet context={{ data }} />
      </main>

      <footer className="mt-24 bg-neutral-900 text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                {logoUrl ? (
                  <img src={logoUrl} alt={companyName} className="w-11 h-11 rounded-2xl object-cover" />
                ) : (
                  <span className="w-11 h-11 rounded-2xl bg-amber-500 flex items-center justify-center text-neutral-900 font-bold text-lg">
                    B
                  </span>
                )}
                <span className="font-semibold text-xl text-white">{companyName}</span>
              </div>
              <p className="text-neutral-400 leading-relaxed max-w-md">
                {data.company_profile.about.slice(0, 150)}...
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Kontak</h4>
              <p className="text-neutral-400">{data.company_profile.address}</p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-500">
                <li>IG: {data.company_profile.social_media.instagram}</li>
                <li>YT: {data.company_profile.social_media.youtube}</li>
                <li>{data.company_profile.social_media.news_portal}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Navigasi</h4>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-neutral-400 hover:text-amber-400 transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-neutral-800 text-center text-sm text-neutral-500">
            © {new Date().getFullYear()} {companyName}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
