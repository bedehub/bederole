import { Link } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

export default function HomePage() {
  const { data } = useOutletContext();
  const { company_profile, programs, press_releases } = data;
  const appearance = data.appearance || {};
  const bgColor = appearance.background_color || "#171717";
  const bgImage = appearance.background_image_url;
  const heroUrl = appearance.hero_image_url; // separate ’hero’ image displayed on right

  const heroStyle = {
    backgroundColor: bgColor,
    ...(bgImage && {
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }),
  };

  return (
    <div>

      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        style={heroStyle}
      >
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-600/10 via-transparent to-transparent" />
        </div>
        {bgImage && <div className="absolute inset-0 bg-neutral-900/70" aria-hidden />}
        {heroUrl && (
          <img
            alt="Hero"
            className="absolute right-0 bottom-0 h-full max-w-[50%] object-cover pointer-events-none hidden md:block"
          />
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full ">
          <div className="max-w-2xl">
            <p className="text-amber-400/90 text-sm font-medium tracking-wider uppercase mb-6">
              Media Lokal & Digital Agency
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-8">
              Bede Grup
            </h1>
           <p className="text-xl text-neutral-400 leading-relaxed mb-10" style={{ whiteSpace: 'normal' }}>
            {company_profile.about.replace(/\n/g, ' ')}
          </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/tentang"
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-neutral-900 font-semibold rounded-2xl transition-colors"
              >
                Pelajari Lebih
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/program"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-medium rounded-2xl transition-colors"
              >
                Program Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6 tracking-tight">
            Visi Kami
          </h2>
          <p className="text-xl text-neutral-600 leading-relaxed">
            {company_profile.vision}
          </p>
        </div>

        <h2 className="text-2xl font-bold text-neutral-900 mb-12">Program Unggulan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program) => (
            <Link
              key={program.id}
              to="/program"
              className="group block bg-white rounded-3xl border border-neutral-200/80 hover:border-neutral-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="aspect-video bg-neutral-200 overflow-hidden">
                {program.image_url ? (
                  <img
                    src={program.image_url}
                    alt={program.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-400">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="p-8">
              <span
                className={`inline-block px-3 py-1.5 rounded-full text-xs font-medium mb-4 ${
                  program.status === "Running"
                    ? "bg-emerald-500/10 text-emerald-700"
                    : "bg-amber-500/10 text-amber-700"
                }`}
              >
                {program.status}
              </span>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3 group-hover:text-amber-600 transition-colors">
                {program.name}
              </h3>
              <p className="text-neutral-600 leading-relaxed">{program.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-neutral-100 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-12">Siaran Pers Terbaru</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {press_releases.slice(0, 2).map((release) => (
              <Link
                key={release.release_id}
                to={`/siaran-pers/${release.release_id}`}
                className="block bg-white rounded-3xl p-8 border border-neutral-200/80 hover:shadow-lg transition-shadow"
              >
                {release.image_url && (
                  <div className="mb-4">
                    <img
                      src={release.image_url}
                      alt={release.title}
                      className="w-full h-40 object-cover rounded-2xl"
                    />
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mb-4">
                  {release.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-neutral-100 text-neutral-600 text-xs font-medium rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3 leading-snug">
                  {release.title}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed line-clamp-3 mb-4">
                  {release.content}
                </p>
                <p className="text-xs text-neutral-500">{release.date} • {release.author}</p>
              </Link>
            ))}
          </div>
          <Link
            to="/siaran-pers"
            className="inline-flex items-center gap-2 mt-10 text-neutral-900 font-semibold hover:text-amber-600 transition-colors"
          >
            Lihat Semua
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="bg-neutral-900 rounded-[2rem] p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-transparent" />
          <div className="relative">
            <h2 className="text-3xl font-bold text-white mb-4">Terhubung Dengan Kami</h2>
            <p className="text-neutral-400 max-w-xl mx-auto mb-8">
              Ikuti update dari Bede Grup melalui channel media sosial.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {Object.entries(company_profile.social_media).map(([key, val]) => (
                <span
                  key={key}
                  className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-neutral-300 text-sm"
                >
                  {val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
