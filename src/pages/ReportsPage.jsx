import { useOutletContext } from "react-router-dom";

export default function ReportsPage() {
  const { data } = useOutletContext();
  const { periodic_reports } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-20">
        <h1 className="text-5xl font-bold text-neutral-900 mb-4 tracking-tight">
          Laporan Berkala
        </h1>
        <p className="text-xl text-neutral-600 max-w-2xl">
          Laporan kinerja dan transparansi Bede Grup untuk publik.
        </p>
      </div>

      <div className="space-y-6">
        {periodic_reports.map((report) => (
          <div
            key={report.report_id}
            className="bg-white rounded-3xl border border-neutral-200/80 p-8 hover:shadow-lg transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <h2 className="text-xl font-semibold text-neutral-900 mb-2">
                {report.title}
              </h2>
              <p className="text-neutral-600 mb-2">{report.summary}</p>
              <p className="text-sm text-neutral-500">Diterbitkan: {report.publish_date}</p>
            </div>
            <a
              href={report.file_url}
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-amber-600 text-white font-medium rounded-xl transition-colors self-start"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Unduh PDF
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
