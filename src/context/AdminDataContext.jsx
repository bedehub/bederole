import { createContext, useContext, useState, useEffect } from "react";
import { companyConfig } from "../data/config";

const STORAGE_KEY = "bede_admin_data";

const defaultData = {
  // allow site/company name to be stored separately so it can be edited
  company_name: companyConfig.company_name,
  company_profile: { ...companyConfig.company_profile },
  programs: [...companyConfig.programs],
  periodic_reports: [...companyConfig.periodic_reports],
  press_releases: [...companyConfig.press_releases],
  appearance: {
    icon_url: "",
    logo_url: "",
    hero_image_url: "",
    background_color: "#171717",
    background_image_url: "",
  },
};

const AdminDataContext = createContext(null);

export function AdminDataProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...defaultData,
          ...parsed,
          appearance: { ...defaultData.appearance, ...(parsed.appearance || {}) },
        };
      }
    } catch (_) {}
    return defaultData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updateProfile = (updates) => {
    const { company_name, ...profileUpdates } = updates;
    setData((prev) => ({
      ...prev,
      company_profile: { ...prev.company_profile, ...profileUpdates },
      ...(company_name ? { company_name } : {}),
    }));
  };

  const updateProgram = (id, updates) => {
    setData((prev) => ({
      ...prev,
      programs: prev.programs.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  };

  const addProgram = (program) => {
    const maxId = Math.max(
      0,
      ...data.programs.map((p) => parseInt(p.id.replace("PRG", "")) || 0)
    );
    const newId = `PRG${String(maxId + 1).padStart(3, "0")}`;
    setData((prev) => ({
      ...prev,
      programs: [...prev.programs, { ...program, id: newId }],
    }));
  };

  const deleteProgram = (id) => {
    setData((prev) => ({
      ...prev,
      programs: prev.programs.filter((p) => p.id !== id),
    }));
  };

  const addReport = (report) => {
    setData((prev) => ({
      ...prev,
      periodic_reports: [...prev.periodic_reports, report],
    }));
  };

  const updateReport = (reportId, updates) => {
    setData((prev) => ({
      ...prev,
      periodic_reports: prev.periodic_reports.map((r) =>
        r.report_id === reportId ? { ...r, ...updates } : r
      ),
    }));
  };

  const addPressRelease = (release) => {
    const maxNum = Math.max(
      0,
      ...data.press_releases.map((p) =>
        parseInt(p.release_id.replace("PR-", "").split("-")[1]) || 0
      )
    );
    const year = new Date().getFullYear();
    const newId = `PR-${year}-${String(maxNum + 1).padStart(3, "0")}`;
    setData((prev) => ({
      ...prev,
      press_releases: [...prev.press_releases, { ...release, release_id: newId }],
    }));
  };

  const updatePressRelease = (releaseId, updates) => {
    setData((prev) => ({
      ...prev,
      press_releases: prev.press_releases.map((r) =>
        r.release_id === releaseId ? { ...r, ...updates } : r
      ),
    }));
  };

  const updateAppearance = (updates) => {
    setData((prev) => ({
      ...prev,
      appearance: { ...(prev.appearance || defaultData.appearance), ...updates },
    }));
  };

  // config object passed to consumers should reflect persisted company_name override
  const configObj = { ...companyConfig, company_name: data.company_name };

  return (
    <AdminDataContext.Provider
      value={{
        data,
        updateProfile,
        updateProgram,
        addProgram,
        deleteProgram,
        addReport,
        updateReport,
        addPressRelease,
        updatePressRelease,
        updateAppearance,
        config: configObj,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) throw new Error("useAdminData must be used within AdminDataProvider");
  return ctx;
}
