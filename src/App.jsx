import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProgramsPage from "./pages/ProgramsPage";
import ProgramDetail from "./pages/ProgramDetail";
import ReportsPage from "./pages/ReportsPage";
import PressReleasesPage from "./pages/PressReleasesPage";
import PressReleaseDetail from "./pages/PressReleaseDetail";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProfile from "./pages/admin/AdminProfile";
import AdminPrograms from "./pages/admin/AdminPrograms";
import AdminReports from "./pages/admin/AdminReports";
import AdminPress from "./pages/admin/AdminPress";
import AdminMetrics from "./pages/admin/AdminMetrics";
import AdminAppearance from "./pages/admin/AdminAppearance";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="tentang" element={<AboutPage />} />
          <Route path="program" element={<ProgramsPage />} />
          <Route path="program/:id" element={<ProgramDetail />} />
          <Route path="laporan" element={<ReportsPage />} />
          <Route path="siaran-pers" element={<PressReleasesPage />} />
          <Route path="siaran-pers/:id" element={<PressReleaseDetail />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="programs" element={<AdminPrograms />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="press" element={<AdminPress />} />
          <Route path="metrics" element={<AdminMetrics />} />
          <Route path="appearance" element={<AdminAppearance />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
