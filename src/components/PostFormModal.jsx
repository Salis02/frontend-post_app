export default function PostFormModal({ isEdit, formData, setFormData, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-lg p-6 rounded shadow-lg relative">
        <h2 className="text-xl font-semibold mb-4">{isEdit ? "Edit Post" : "Buat Post Baru"}</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Isi</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded"
              rows={4}
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-800 rounded">
              Batal
            </button>
            <button type="submit" className={`px-4 py-2 ${isEdit ? "bg-yellow-500" : "bg-blue-600"} text-white rounded`}>
              {isEdit ? "Simpan Perubahan" : "Simpan"}
            </button>
          </div>
        </form>
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl">
          &times;
        </button>
      </div>
    </div>
  );
}
