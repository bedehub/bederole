import { useOutletContext, Link } from "react-router-dom";

export default function PressReleasesPage() {
  const { data } = useOutletContext();
  const { press_releases } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-20">
        <h1 className="text-5xl font-bold text-neutral-900 mb-4 tracking-tight">
          Siaran Pers
        </h1>
        <p className="text-xl text-neutral-600 max-w-2xl">
          Berita resmi dan pengumuman dari Bede Grup.
        </p>
      </div>

      <div className="space-y-10">
        {press_releases.map((release) => (
          <Link
            key={release.release_id}
            to={`/siaran-pers/${release.release_id}`}
            className="block bg-white rounded-3xl border border-neutral-200/80 p-10 hover:shadow-lg transition-shadow"
          >
            {release.image_url && (
              <div className="mb-6">
                <img src={release.image_url} alt={release.title} className="w-full h-48 object-cover rounded-2xl" />
              </div>
            )}
            <div className="flex flex-wrap gap-2 mb-6">
              {release.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-neutral-100 text-neutral-600 text-sm rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">{release.title}</h2>
            <p className="text-neutral-600 leading-relaxed mb-6">{release.content}</p>
            <footer className="text-sm text-neutral-500 pt-4 border-t border-neutral-100">
              {release.date} • {release.author} • {release.release_id}
            </footer>
          </Link>
        ))}
      </div>
    </div>
  );
}
