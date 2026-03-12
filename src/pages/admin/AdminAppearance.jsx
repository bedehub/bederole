import { useState, useRef, useEffect } from "react";
import { useAdminData } from "../../context/AdminDataContext";

export default function AdminAppearance() {
  const { data, updateAppearance } = useAdminData();
  const appearance = data.appearance || {
    icon_url: "",
    logo_url: "",
    background_color: "#171717",
    background_image_url: "",
  };
  const [saved, setSaved] = useState(false);
  const iconInputRef = useRef(null);
  const logoInputRef = useRef(null);
  const bgInputRef = useRef(null);

  const [form, setForm] = useState({
    icon_url: appearance.icon_url || "",
    logo_url: appearance.logo_url || "",
    background_color: appearance.background_color || "#171717",
    background_image_url: appearance.background_image_url || "",
  });

  useEffect(() => {
    setForm({
      icon_url: appearance.icon_url || "",
      logo_url: appearance.logo_url || "",
      background_color: appearance.background_color || "#171717",
      background_image_url: appearance.background_image_url || "",
    });
  }, [appearance.icon_url, appearance.logo_url, appearance.background_color, appearance.background_image_url]);
  const handleIconFile = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        const url = reader.result;
        setForm((f) => ({ ...f, icon_url: url }));
        updateAppearance({ icon_url: url });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoFile = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        const url = reader.result;
        setForm((f) => ({ ...f, logo_url: url }));
        updateAppearance({ logo_url: url });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBgFile = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        const url = reader.result;
        setForm((f) => ({ ...f, background_image_url: url }));
        updateAppearance({ background_image_url: url });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      };
      reader.readAsDataURL(file);
    }
  };



  const handleSubmit = (e) => {
    e.preventDefault();
    updateAppearance(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const resetIcon = () => {
    setForm((f) => ({ ...f, icon_url: "" }));
    updateAppearance({ icon_url: "" });
  };

  const resetLogo = () => {
    setForm((f) => ({ ...f, logo_url: "" }));
    updateAppearance({ logo_url: "" });
  };

  const resetBackground = () => {
    setForm((f) => ({
      ...f,
      background_color: "#171717",
      background_image_url: "",
    }));
    updateAppearance({ background_color: "#171717", background_image_url: "" });
  };



  return (
    <div className="max-w-2xl space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Situs icon */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-8">
          <h2 className="text-lg font-semibold text-neutral-800 mb-4">Icon Situs (favicon)</h2>
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center overflow-hidden">
              {form.icon_url ? (
                <img
                  src={form.icon_url}
                  alt="Icon"
                  className="w-full h-full object-contain"
                />
              ) : (
                <svg
                  className="w-10 h-10 text-neutral-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3v18h18V3H3zm16 16H5V5h14v14z"
                  />
                </svg>
              )}
            </div>
            <div className="flex-1 space-y-3">
              <input
                type="file"
                ref={iconInputRef}
                accept="image/*"
                onChange={handleIconFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => iconInputRef.current?.click()}
                className="px-4 py-2 bg-neutral-900 hover:bg-amber-600 text-white text-sm font-medium rounded-xl"
              >
                Upload Icon
              </button>
              <p className="text-sm text-neutral-500">
                Atau masukkan URL gambar:
              </p>
              <input
                type="url"
                value={form.icon_url}
                onChange={(e) => setForm({ ...form, icon_url: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
              />
              {form.icon_url && (
                <button
                  type="button"
                  onClick={resetIcon}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Kembalikan ke default
                </button>
              )}
            </div>
          </div>
        </div>

      {/* Logo */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-8">
          <h2 className="text-lg font-semibold text-neutral-800 mb-4">Logo Perusahaan</h2>
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-neutral-100 border border-neutral-200 flex items-center justify-center overflow-hidden">
              {form.logo_url ? (
                <img
                  src={form.logo_url}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-3xl font-bold text-neutral-400">B</span>
              )}
            </div>
            <div className="flex-1 space-y-3">
              <input
                type="file"
                ref={logoInputRef}
                accept="image/*"
                onChange={handleLogoFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="px-4 py-2 bg-neutral-900 hover:bg-amber-600 text-white text-sm font-medium rounded-xl"
              >
                Upload Logo
              </button>
              <p className="text-sm text-neutral-500">
                Atau masukkan URL gambar:
              </p>
              <input
                type="url"
                value={form.logo_url}
                onChange={(e) => setForm({ ...form, logo_url: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
              />
              {form.logo_url && (
                <button
                  type="button"
                  onClick={resetLogo}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Kembalikan ke default
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Latar Belakang Hero */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-8">
          <h2 className="text-lg font-semibold text-neutral-800 mb-4">
            Latar Belakang Hero
          </h2>
          <p className="text-sm text-neutral-600 mb-6">
            Mengatur latar belakang bagian hero (bagian gelap dengan judul &quot;Bede Grup&quot;) di halaman beranda.
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Warna Latar Belakang
              </label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={form.background_color}
                  onChange={(e) =>
                    setForm({ ...form, background_color: e.target.value })
                  }
                  className="w-12 h-12 rounded-lg border border-neutral-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={form.background_color}
                  onChange={(e) =>
                    setForm({ ...form, background_color: e.target.value })
                  }
                  className="flex-1 px-4 py-3 border border-neutral-200 rounded-xl font-mono text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Gambar Latar Belakang (opsional)
              </label>
              <input
                type="file"
                ref={bgInputRef}
                accept="image/*"
                onChange={handleBgFile}
                className="hidden"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => bgInputRef.current?.click()}
                  className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-sm font-medium rounded-xl"
                >
                  Upload Gambar
                </button>
                {form.background_image_url && (
                  <button
                    type="button"
                    onClick={() => {
                      setForm((f) => ({ ...f, background_image_url: "" }));
                      updateAppearance({ background_image_url: "" });
                    }}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    Hapus gambar
                  </button>
                )}
              </div>
              {form.background_image_url && (
                <div className="mt-3 w-full h-16 rounded-xl border border-neutral-200 overflow-hidden bg-neutral-100">
                  <img
                    src={form.background_image_url}
                    alt="Background preview"
                    className="w-full h-full object-cover opacity-60"
                  />
                </div>
              )}
          </div>
        </div>

        <button
          type="button"
          onClick={resetBackground}
          className="mt-4 text-sm text-neutral-500 hover:text-neutral-700"
        >
          Reset ke default
        </button>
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
