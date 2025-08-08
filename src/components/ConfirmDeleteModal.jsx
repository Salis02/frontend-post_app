export default function ConfirmDeleteModal({ post, onCancel, onConfirm }) {
  if (!post) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-sm p-6 rounded shadow-lg text-center">
        <h2 className="text-xl font-semibold mb-4">Yakin hapus post ini?</h2>
        <p className="text-gray-700 mb-4">{post.title}</p>
        <div className="flex justify-center gap-4">
          <button onClick={onCancel} className="px-4 py-2 bg-gray-300 text-gray-800 rounded">Batal</button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded">Ya, Hapus</button>
        </div>
      </div>
    </div>
  );
}
