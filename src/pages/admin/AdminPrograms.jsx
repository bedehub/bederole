import { useState } from "react";
import { useAdminData } from "../../context/AdminDataContext";

export default function AdminPrograms() {
  const { data, updateProgram, addProgram, deleteProgram, config } = useAdminData();
  const { programs } = data;
  const { allow_add_new, allow_delete } = config.admin_panel_config.modules.program_editor;

  const [editingId, setEditingId] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newProgram, setNewProgram] = useState({
    name: "",
    description: "",
    status: "Running",
    image_url: "",
  });

  const handleSaveEdit = (id) => {
    const p = programs.find((x) => x.id === id);
    if (p) updateProgram(id, { name: p.name, description: p.description, status: p.status, image_url: p.image_url });
    setEditingId(null);
  };

  const handleAdd = () => {
    if (newProgram.name && newProgram.description) {
      addProgram(newProgram);
      setNewProgram({ name: "", description: "", status: "Running", image_url: "" });
      setShowAdd(false);
    }
  };

  const handleImageUpload = (programId, file) => {
    if (!file?.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateProgram(programId, { ...programs.find((p) => p.id === programId), image_url: reader.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-600">
          Tambah baru: {allow_add_new ? "Aktif" : "Nonaktif"} • Hapus: {allow_delete ? "Aktif" : "Nonaktif"}
        </p>
        {allow_add_new && (
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="px-5 py-2.5 bg-neutral-900 hover:bg-amber-600 text-white font-medium rounded-xl transition-colors"
          >
            {showAdd ? "Batal" : "+ Tambah Program"}
          </button>
        )}
      </div>

      {showAdd && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
          <h3 className="font-semibold text-neutral-800 mb-4">Program Baru</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Nama program"
              value={newProgram.name}
              onChange={(e) => setNewProgram({ ...newProgram, name: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
            />
            <textarea
              placeholder="Deskripsi"
              value={newProgram.description}
              onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
              rows={3}
            />
            <select
              value={newProgram.status}
              onChange={(e) => setNewProgram({ ...newProgram, status: e.target.value })}
              className="px-4 py-3 border border-neutral-200 rounded-xl"
            >
              <option>Running</option>
              <option>Active</option>
            </select>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Foto Program (URL atau upload)</label>
              <input
                type="url"
                placeholder="https://..."
                value={newProgram.image_url}
                onChange={(e) => setNewProgram({ ...newProgram, image_url: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl"
              />
            </div>
            <button
              onClick={handleAdd}
              className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-xl"
            >
              Simpan
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {programs.map((program) => (
          <div
            key={program.id}
            className="bg-white rounded-2xl border border-neutral-200 p-6 flex flex-col sm:flex-row sm:items-start gap-4"
          >
            <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-neutral-100">
              {program.image_url ? (
                <img src={program.image_url} alt={program.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-neutral-400">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              {editingId === program.id ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-neutral-500 mb-1">Foto (URL)</label>
                    <input
                      value={program.image_url || ""}
                      onChange={(e) =>
                        updateProgram(program.id, { ...program, image_url: e.target.value })
                      }
                      placeholder="https://..."
                      className="w-full px-3 py-2 border rounded-lg text-sm"
                    />
                  </div>
                  <input
                    value={program.name}
                    onChange={(e) =>
                      updateProgram(program.id, { ...program, name: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <textarea
                    value={program.description}
                    onChange={(e) =>
                      updateProgram(program.id, { ...program, description: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                    rows={2}
                  />
                  <select
                    value={program.status}
                    onChange={(e) =>
                      updateProgram(program.id, { ...program, status: e.target.value })
                    }
                    className="px-4 py-2 border rounded-lg"
                  >
                    <option>Running</option>
                    <option>Active</option>
                  </select>
                  <div>
                    <label className="block text-xs text-neutral-500 mb-1">Atau upload foto</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(program.id, e.target.files?.[0])}
                      className="text-sm"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-neutral-500">{program.id}</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        program.status === "Running"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {program.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-neutral-800">{program.name}</h3>
                  <p className="text-sm text-neutral-600 mt-1">{program.description}</p>
                </>
              )}
            </div>
            <div className="flex gap-2">
              {editingId === program.id ? (
                <button
                  onClick={() => handleSaveEdit(program.id)}
                  className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-xl"
                >
                  Selesai
                </button>
              ) : (
                <button
                  onClick={() => setEditingId(program.id)}
                  className="px-4 py-2 bg-neutral-900 hover:bg-amber-600 text-white text-sm font-medium rounded-xl"
                >
                  Edit
                </button>
              )}
              {allow_delete && (
                <button
                  onClick={() => deleteProgram(program.id)}
                  className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 text-sm font-medium rounded-xl"
                >
                  Hapus
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
