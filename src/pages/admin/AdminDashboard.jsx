import { Link } from "react-router-dom";
import { useAdminData } from "../../context/AdminDataContext";

export default function AdminDashboard() {
  const { data, config } = useAdminData();
  const { programs, periodic_reports, press_releases } = data;

  const modules = [
    { path: "/admin/profile", label: "Profil", count: 1 },
    { path: "/admin/programs", label: "Program", count: programs.length },
    { path: "/admin/reports", label: "Laporan", count: periodic_reports.length },
    { path: "/admin/press", label: "Siaran Pers", count: press_releases.length },
  ];

  const metrics = config.admin_panel_config.performance_monitoring.metrics_tracked;
  const sampleData = {
    "Visitor Count": "12.5K",
    "Engagement Rate": "4.2%",
    "Ads Revenue": "Rp 8.2M",
    "Project Status": "3 Active",
  };

  return (
    <div className="space-y-10">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {modules.map((mod) => (
          <Link
            key={mod.path}
            to={mod.path}
            className="bg-white rounded-2xl border border-neutral-200 p-6 hover:shadow-lg hover:border-amber-200 transition-all"
          >
            <p className="text-sm text-neutral-500 mb-1">{mod.label}</p>
            <p className="text-3xl font-bold text-neutral-900">{mod.count}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200 p-6">
        <h2 className="text-lg font-semibold text-neutral-800 mb-4">Metrik Kinerja</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <div key={m} className="p-4 bg-neutral-50 rounded-xl">
              <p className="text-sm text-neutral-600">{m}</p>
              <p className="text-xl font-bold text-neutral-900 mt-1">{sampleData[m] || "—"}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-neutral-800 mb-4">Akses Cepat</h2>
          <div className="space-y-2">
            {modules.map((mod) => (
              <Link
                key={mod.path}
                to={mod.path}
                className="block px-4 py-3 bg-neutral-50 hover:bg-amber-50 rounded-xl text-sm font-medium text-neutral-700 hover:text-amber-800 transition-colors"
              >
                {mod.label}
              </Link>
            ))}
            <Link
              to="/admin/appearance"
              className="block px-4 py-3 bg-neutral-50 hover:bg-amber-50 rounded-xl text-sm font-medium text-neutral-700 hover:text-amber-800 transition-colors"
            >
              Logo & Tampilan
            </Link>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-neutral-200 p-6">
          <h2 className="text-lg font-semibold text-neutral-800 mb-4">Konfigurasi Modul</h2>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li>Profil: Update {config.admin_panel_config.modules.profile_manager.last_update}</li>
            <li>Program: Tambah baru {config.admin_panel_config.modules.program_editor.allow_add_new ? "✓" : "✗"}</li>
            <li>Laporan: Max {config.admin_panel_config.modules.report_uploader.max_file_size}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
