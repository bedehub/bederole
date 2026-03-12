import { useState } from "react";
import { useAdminData } from "../../context/AdminDataContext";

export default function AdminReports() {
  const { data, addReport, config } = useAdminData();
  const { periodic_reports } = data;
  const { allowed_format, max_file_size } = config.admin_panel_config.modules.report_uploader;

  const [form, setForm] = useState({
    title: "",
    publish_date: new Date().toISOString().slice(0, 10),
    summary: "",
    file_url: "/downloads/reports/placeholder.pdf",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title && form.summary) {
      addReport({
        report_id: `REP${new Date().getFullYear()}-Q${Math.ceil((new Date().getMonth() + 1) / 3)}-${Date.now().toString(36).toUpperCase()}`,
        ...form,
      });
      setForm({
        title: "",
        publish_date: new Date().toISOString().slice(0, 10),
        summary: "",
        file_url: "/downloads/reports/placeholder.pdf",
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <p className="text-sm text-amber-800">
          Format: {allowed_format.join(", ")} • Maks: {max_file_size}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200 p-8">
        <h2 className="text-lg font-semibold text-neutral-800 mb-6">Upload Laporan Baru</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Judul</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Laporan Kinerja Kuartal..."
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Tanggal</label>
            <input
              type="date"
              value={form.publish_date}
              onChange={(e) => setForm({ ...form, publish_date: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Ringkasan</label>
            <textarea
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
              rows={3}
              required
            />
          </div>
          <div className="border-2 border-dashed border-neutral-200 rounded-xl p-8 text-center">
            <p className="text-neutral-500 text-sm mb-2">
              Upload file (simulasi – tanpa backend file disimpan di path default)
            </p>
            <p className="text-xs text-neutral-400">{allowed_format.join(", ")} • Max {max_file_size}</p>
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-neutral-900 hover:bg-amber-600 text-white font-semibold rounded-xl"
          >
            Simpan Laporan
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-neutral-800 mb-4">Laporan Terupload</h2>
        <div className="space-y-4">
          {periodic_reports.map((report) => (
            <div
              key={report.report_id}
              className="bg-white rounded-2xl border border-neutral-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-semibold text-neutral-800">{report.title}</h3>
                <p className="text-sm text-neutral-500">Diterbitkan: {report.publish_date}</p>
              </div>
              <a
                href={report.file_url}
                download
                className="px-4 py-2 bg-neutral-900 hover:bg-amber-600 text-white text-sm font-medium rounded-xl inline-block"
              >
                Unduh
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
