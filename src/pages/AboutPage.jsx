import { useOutletContext } from "react-router-dom";

export default function AboutPage() {
  const { data } = useOutletContext();
  const { company_profile } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-20">
        <h1 className="text-5xl font-bold text-neutral-900 mb-4 tracking-tight">
          Tentang Kami
        </h1>
        <p className="text-xl text-neutral-600">Bede Grup</p>
        <p className="text-neutral-500">Media Lokal & Digital Agency • Didirikan 2024</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 mb-24">
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Tentang Perusahaan</h2>
          <p className="text-neutral-600 leading-relaxed text-lg">
            {company_profile.about}
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Visi</h2>
          <blockquote className="bg-amber-50 border-l-4 border-amber-500 p-8 rounded-r-2xl">
            <p className="text-neutral-800 text-lg font-medium italic leading-relaxed">
              &ldquo;{company_profile.vision}&rdquo;
            </p>
          </blockquote>
        </section>
      </div>

      <section className="mb-24">
        <h2 className="text-2xl font-bold text-neutral-900 mb-10">Misi</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {company_profile.mission.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 border border-neutral-200/80 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-neutral-900 text-white rounded-2xl flex items-center justify-center font-bold text-xl mb-6">
                {index + 1}
              </div>
              <p className="text-neutral-700 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral-100 rounded-[2rem] p-12 lg:p-16">
        <h2 className="text-2xl font-bold text-neutral-900 mb-10">Kontak & Media Sosial</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Alamat</h3>
            <p className="text-neutral-600">{company_profile.address}</p>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Media Sosial</h3>
            <ul className="space-y-2 text-neutral-600">
              <li>Instagram: {company_profile.social_media.instagram}</li>
              <li>YouTube: {company_profile.social_media.youtube}</li>
              <li>Portal: {company_profile.social_media.news_portal}</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
