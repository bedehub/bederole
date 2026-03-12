import { useParams, useOutletContext, Link } from "react-router-dom";

export default function PressReleaseDetail() {
  const { data } = useOutletContext();
  const { press_releases } = data;
  const { id } = useParams();
  const releaseIndex = press_releases.findIndex((r) => r.release_id === id);
  const release = press_releases[releaseIndex];

  if (releaseIndex === -1) {
    return (
      <div className="max-w-3xl mx-auto py-24">
        <p className="text-center text-red-600">Siaran pers tidak ditemukan.</p>
        <div className="text-center mt-4">
          <Link
            to="/siaran-pers"
            className="text-amber-600 hover:underline"
          >
            Kembali ke daftar siaran pers
          </Link>
        </div>
      </div>
    );
  }

  const nextRelease = press_releases[releaseIndex + 1];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      {release.image_url && (
        <img
          src={release.image_url}
          alt={release.title}
          className="w-full h-64 object-cover rounded-2xl mb-8"
        />
      )}
      <h1 className="text-4xl font-bold text-neutral-900 mb-6">
        {release.title}
      </h1>
      <div className="text-sm text-neutral-500 mb-8">
        {release.date} &bull; {release.author}
      </div>
      <div className="prose prose-neutral max-w-none mb-12">
        {release.content}
      </div>

      {/* navigation */}
      {nextRelease && (
        <div className="mb-12">
          <p className="text-sm text-neutral-600">
            Halaman Selanjutnya:{' '}
            <Link
              to={`/siaran-pers/${nextRelease.release_id}`}
              className="text-amber-600 hover:underline"
            >
              {nextRelease.title}
            </Link>
          </p>
          {/* simple page numbers */}
          <nav className="flex items-center gap-2 mt-2">
            {press_releases.map((r, idx) => (
              <Link
                key={r.release_id}
                to={`/siaran-pers/${r.release_id}`}
                className={`text-sm px-2 py-1 rounded ${
                  idx === releaseIndex
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {idx + 1}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <div className="flex gap-2 flex-wrap">
        {release.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1.5 bg-neutral-100 text-neutral-600 text-sm rounded-lg"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}