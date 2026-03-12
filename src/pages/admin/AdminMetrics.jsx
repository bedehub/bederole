import { companyConfig } from "../../data/config";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminMetrics() {
  const { performance_monitoring } = companyConfig.admin_panel_config;
  const metrics = performance_monitoring.metrics_tracked;

  // Placeholder data untuk demo (numeric values for chart)
  const sampleData = {
    "Visitor Count": 12500,
    "Engagement Rate": 4.2,
    "Ads Revenue": 8200000,
    "Project Status": 3,
  };

  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric}
            className="bg-white rounded-xl border border-slate-200 p-6"
          >
            <p className="text-sm text-slate-500 mb-1">{metric}</p>
            <p className="text-2xl font-bold text-slate-800">
              {sampleData[metric] || "—"}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Grafik Kinerja
        </h2>
        <div className="h-64">
          <Bar
            data={{
              labels: metrics,
              datasets: [
                {
                  label: 'Value',
                  data: metrics.map((m) => sampleData[m] || 0),
                  backgroundColor: 'rgba(59, 130, 246, 0.6)',
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: {
                legend: { position: 'top' },
                title: { display: false },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
