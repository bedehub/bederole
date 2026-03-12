import { useState } from "react";
import { useAdminData } from "../../context/AdminDataContext";

export default function AdminPress() {
  const { data, addPressRelease, updatePressRelease, config } = useAdminData();
  const { press_releases } = data;
  const { status_options } = config.admin_panel_config.modules.press_release_studio;

  const [form, setForm] = useState({
    title: "",
    image_url: "",
    content: "",
    author: "CEO Office",
    status: "Published",
    tags: "Corporate",
  });
  const [editingId, setEditingId] = useState(null);

  const handleImageUpload = (releaseId, file) => {
    if (!file?.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result;
      if (editingId && releaseId === editingId) {
        // updating an existing press release
        updatePressRelease(releaseId, { ...press_releases.find((r) => r.release_id === releaseId), image_url: url });
      } else {
        // not editing yet, just store in form
        setForm((f) => ({ ...f, image_url: url }));
      }
      // always update form so preview shows immediately
      setForm((f) => ({ ...f, image_url: url }));
    };
    reader.readAsDataURL(file);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title && form.content) {
      addPressRelease({
        title: form.title,
        image_url: form.image_url,
        content: form.content,
        author: form.author,
        date: new Date().toISOString().slice(0, 10),
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      });
      setForm({
        title: "",
        image_url: "",
        content: "",
        author: "CEO Office",
        status: "Published",
        tags: "Corporate",
      });
    }
  };

  const startEdit = (r) => {
    setEditingId(r.release_id);
    setForm({
      title: r.title,
      image_url: r.image_url || "",
      content: r.content,
      author: r.author,
      tags: r.tags.join(", "),
    });
  };

  const saveEdit = () => {
    if (editingId && form.title && form.content) {
      updatePressRelease(editingId, {
        title: form.title,
        image_url: form.image_url,
        content: form.content,
        author: form.author,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      });
      setEditingId(null);
      setForm({ title: "", image_url: "", content: "", author: "CEO Office", status: "Published", tags: "Corporate" });
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-neutral-200 p-8">
        <h2 className="text-lg font-semibold text-neutral-800 mb-6">
          {editingId ? "Edit Siaran Pers" : "Buat Siaran Pers Baru"}
        </h2>
        <form
          onSubmit={editingId ? (e) => { e.preventDefault(); saveEdit(); } : handleSubmit}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Judul</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Penulis</label>
            <input
              type="text"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Tags (pisah koma)</label>
            <input
              type="text"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="Corporate, Tech Update"
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Gambar Utama (URL atau upload)</label>
            {form.image_url && (
              <div className="mb-2">
                <img src={form.image_url} alt="preview" className="w-full h-32 object-cover rounded-lg" />
              </div>
            )}
            <input
              type="url"
              placeholder="https://..."
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl mb-2"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                // if editing, pass the current id, else use a dummy 'new' just to track form
                handleImageUpload(editingId || 'new', file);
              }}
              className="text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Konten</label>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
              rows={6}
              required
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="px-6 py-3 bg-neutral-900 hover:bg-amber-600 text-white font-semibold rounded-xl"
            >
              {editingId ? "Simpan Perubahan" : "Publikasikan"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm({
                    title: "",
                    content: "",
                    author: "CEO Office",
                    status: "Published",
                    tags: "Corporate",
                  });
                }}
                className="px-6 py-3 bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-medium rounded-xl"
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-neutral-800 mb-4">Daftar Siaran Pers</h2>
        <div className="space-y-4">
          {press_releases.map((release) => (
            <div
              key={release.release_id}
              className="bg-white rounded-2xl border border-neutral-200 p-6"
            >
              {release.image_url && (
                <div className="mb-2">
                  <img
                    src={release.image_url}
                    alt={release.title}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>
              )}
              <div className="flex flex-wrap gap-2 mb-2">
                {release.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-semibold text-neutral-800">{release.title}</h3>
              <p className="text-sm text-neutral-600 mt-1 line-clamp-2">{release.content}</p>
              <p className="text-xs text-neutral-500 mt-2">{release.date} • {release.author}</p>
              <button
                onClick={() => startEdit(release)}
                className="mt-4 px-4 py-2 bg-neutral-100 hover:bg-amber-100 text-neutral-700 text-sm font-medium rounded-xl"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
