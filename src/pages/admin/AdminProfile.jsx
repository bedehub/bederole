import { useState, useEffect } from "react";
import { useAdminData } from "../../context/AdminDataContext";

export default function AdminProfile() {
  const { data, updateProfile } = useAdminData();
  const { company_profile } = data;
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState(() => ({
    company_name: data.company_name || "",
    about: company_profile.about,
    vision: company_profile.vision,
    mission: company_profile.mission,
    address: company_profile.address,
    instagram: company_profile.social_media?.instagram ?? "",
    youtube: company_profile.social_media?.youtube ?? "",
    news_portal: company_profile.social_media?.news_portal ?? "",
  }));

  useEffect(() => {
    setForm({
      company_name: data.company_name || "",
      about: company_profile.about,
      vision: company_profile.vision,
      mission: company_profile.mission,
      address: company_profile.address,
      instagram: company_profile.social_media?.instagram ?? "",
      youtube: company_profile.social_media?.youtube ?? "",
      news_portal: company_profile.social_media?.news_portal ?? "",
    });
  }, [company_profile, data.company_name]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      company_name: form.company_name,
      about: form.about,
      vision: form.vision,
      mission: form.mission,
      address: form.address,
      social_media: {
        instagram: form.instagram,
        youtube: form.youtube,
        news_portal: form.news_portal,
      },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-2xl border border-neutral-200 p-8">
          <h2 className="text-lg font-semibold text-neutral-800 mb-6">Profil Perusahaan</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Nama Situs</label>
              <input
                type="text"
                value={form.company_name}
                onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">About</label>
              <textarea
                value={form.about}
                onChange={(e) => setForm({ ...form, about: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                rows={5}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Vision</label>
              <input
                type="text"
                value={form.vision}
                onChange={(e) => setForm({ ...form, vision: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Mission (satu per baris)</label>
              <textarea
                value={form.mission.join("\n")}
                onChange={(e) =>
                  setForm({ ...form, mission: e.target.value.split("\n").filter(Boolean) })
                }
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                rows={4}
                placeholder="Misi 1&#10;Misi 2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Alamat</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Instagram</label>
                <input
                  type="text"
                  value={form.instagram}
                  onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                  className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">YouTube</label>
                <input
                  type="text"
                  value={form.youtube}
                  onChange={(e) => setForm({ ...form, youtube: e.target.value })}
                  className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Portal</label>
                <input
                  type="text"
                  value={form.news_portal}
                  onChange={(e) => setForm({ ...form, news_portal: e.target.value })}
                  className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="px-8 py-3 bg-neutral-900 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors"
        >
          {saved ? "✓ Tersimpan" : "Simpan Perubahan"}
        </button>
      </form>
    </div>
  );
}
