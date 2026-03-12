import { useParams, useOutletContext, Link } from "react-router-dom";

export default function ProgramDetail() {
  const { data } = useOutletContext();
  const { programs } = data;
  const { id } = useParams();
  const program = programs.find((p) => p.id === id);

  if (!program) {
    return (
      <div className="max-w-3xl mx-auto py-24">
        <p className="text-center text-red-600">Program tidak ditemukan.</p>
        <div className="text-center mt-4">
          <Link
            to="/program"
            className="text-amber-600 hover:underline"
          >
            Kembali ke daftar program
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <Link
        to="/program"
        className="inline-block mb-8 text-sm text-amber-600 hover:underline"
      >
        ← Kembali ke Program
      </Link>

      <div className="bg-white rounded-3xl border border-neutral-200/80 p-12 flex flex-col lg:flex-row gap-12">
        <div className="flex-shrink-0 w-full lg:w-1/3 h-auto">
          {program.image_url ? (
            <img
              src={program.image_url}
              alt={program.name}
              className="w-full h-full object-cover rounded-2xl"
            />
          ) : (
            <div className="w-full h-64 bg-neutral-200 flex items-center justify-center rounded-2xl">
              <svg className="w-16 h-16 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">
            {program.name}
          </h1>
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-6 ${
              program.status === "Running"
                ? "bg-emerald-500/10 text-emerald-700"
                : "bg-amber-500/10 text-amber-700"
            }`}
          >
            {program.status}
          </span>
          <p className="text-neutral-700 leading-relaxed text-lg">
            {program.description}
          </p>
          {/* additional details could go here */}
        </div>
      </div>
    </div>
  );
}