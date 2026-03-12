import { useOutletContext, Link } from "react-router-dom";

export default function ProgramsPage() {
  const { data } = useOutletContext();
  const { programs } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-20">
        <h1 className="text-5xl font-bold text-neutral-900 mb-4 tracking-tight">
          Program Kami
        </h1>
        <p className="text-xl text-neutral-600 max-w-2xl">
          Ekosistem layanan Bede Grup untuk masyarakat dan UMKM.
        </p>
      </div>

      <div className="space-y-8">
        {programs.map((program) => (
          <Link
            key={program.id}
            to={`/program/${program.id}`}
            className="block bg-white rounded-3xl border border-neutral-200/80 p-10 lg:p-12 hover:shadow-xl transition-all flex flex-col lg:flex-row lg:items-center gap-8"
          >
            <div className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-neutral-200">
              {program.image_url ? (
                <img
                  src={program.image_url}
                  alt={program.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-neutral-400">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h2 className="text-2xl font-bold text-neutral-900">{program.name}</h2>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    program.status === "Running"
                      ? "bg-emerald-500/10 text-emerald-700"
                      : "bg-amber-500/10 text-amber-700"
                  }`}
                >
                  {program.status}
                </span>
              </div>
              <p className="text-neutral-600 leading-relaxed text-lg">{program.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
