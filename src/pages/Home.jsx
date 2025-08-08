import React, {useEffect ,useState} from "react";
import { Link } from "react-router-dom";

function Home() {
    //State adalah sebuah variabel yang dapat berubah seiring waktu.
    // Ini digunakan untuk mengelola data yang dapat berubah, seperti status modal.
    
	 const [showModal, setShowModal] = useState(false);

    const [selectedPost, setSelectedPost] = useState(null);

    const [selectedToDelete, setSelectedToDelete] = useState(null);

    const [notification, setNotification] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);
	
	 const [newPost, setNewPost] = useState({
		title: "",
		body: "",
	 });

	 const [editedPost, setEditedPost] = useState({ 
		title: "", 
		body: "" 
	});

	 const handleDeletePost = async (id) => {
      try {
        await fetch(`http://localhost:5000/api/posts/${id}`, {
          method: 'DELETE'
        });
        setPosts(posts.filter((post) => post.id !== id));
      } catch (err) {
        console.error('Gagal hapus post:', err);
      }
    };

    const fetchPosts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/posts');
        const data = await res.json();
        if (Array.isArray(data)) {
          setPosts(data);
        } else if (data && Array.isArray(data.data)) {
          setPosts(data.data);
        } else {
          setPosts([]);
        }
      } catch (err) {
        console.error('Gagal fetch posts:', err);
      }
    };


	const [posts, setPosts] = useState ([]);
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">

        {notification && (
          <div className="mb-4 p-4 bg-green-100 text-green-800 rounded">
            {notification}
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Daftar Postingan</h1>
            <div className="flex gap-4">
            {isLoggedIn && (
                <button
                onClick={() => setShowModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                + Buat Post
                </button>
            )}

            {!isLoggedIn ? (
                <button
                onClick={() => setIsLoggedIn(true)}
                className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                >
                Login akun
                </button>
            ) : (
                <button
                onClick={() => setIsLoggedIn(false)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                >
                Logout
                </button>
            )}
            </div>
        </div>

        {posts.length === 0 ? (
          <p className="text-gray-600">Belum ada postingan.</p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="border p-4 rounded-lg shadow-sm bg-gray-50">
                <h2 className="text-lg font-semibold">{post.title}</h2>
                <p className="text-gray-700 mt-1">{post.content}</p>
                <div className="flex gap-2 mt-4">
                  <button className="px-3 py-1 text-sm bg-yellow-400 text-white rounded hover:bg-yellow-500"
                    onClick={() => {
							 setSelectedPost(post);
						    setEditedPost({ 
								title: post.title, 
								content: post.content 
							});
							}}
                      >
                    Edit
                  </button>
                  <button
						 onClick={() => setSelectedToDelete(post)}
						 className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700">
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
       {/* Modal Buat Post */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-lg p-6 rounded shadow-lg relative">
            <h2 className="text-xl font-semibold mb-4">Buat Post Baru</h2>
            <form 
				onSubmit={async (e) => {
						e.preventDefault();
						const newId = posts.length + 1;

						try {
              const res = await fetch('http://localhost:5000/api/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  title: newPost.title,
                  content: newPost.content,
                  userId: 1 // sementara hardcode userId 1, nanti pakai dari auth
                })
              });
              const saved = await res.json();
              setPosts([...posts, { id: saved.id, title: saved.title, content: saved.content }]);
              setNewPost({ title: "", content: "" });
              setShowModal(false);
              setNotification("Post berhasil ditambahkan!");
              setTimeout(() => setNotification(""), 3000);
            } catch (err) {
              console.error('Gagal tambah post:', err);
            }
						}}	
				className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Judul
                </label>
                <input
                  type="text"
						value={newPost.title}
						onChange={(e) => setNewPost({ 
							...newPost, 
							title: e.target.value 
						})}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
                  placeholder="Judul postingan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Isi
                </label>
                <textarea
					   value= {newPost.content}
					   onChange={(e) => setNewPost({ 
							...newPost, 
							content: e.target.value 
						})}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
                  placeholder="Isi konten..."
                  rows={4}
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gambar (opsional)
                </label>
                <input type="file" className="w-full text-sm" />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Simpan
                </button>
              </div>
            </form>

            {/* Tombol X tutup */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Modal Edit Post */}
        {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white w-full max-w-lg p-6 rounded shadow-lg relative">
            <h2 className="text-xl font-semibold mb-4">Edit Postingan</h2>
            <form 
				onSubmit={ async (e) => {
					e.preventDefault();
					try {
            const res = await fetch(`http://localhost:5000/api/posts/${selectedPost.id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                title: editedPost.title,
                content: editedPost.content
              })
            });

            const updated = await res.json();

            setPosts(posts.map((p) =>
              p.id === updated.id
                ? { id: updated.id, title: updated.title, body: updated.content }
                : p
            ));
            setSelectedPost(null);
            setEditedPost({ title: "", content: "" });
             setNotification("Post berhasil diperbaharui!");
              setTimeout(() => setNotification(""), 3000);
          } catch (err) {
            console.error('Gagal update post:', err);
          }
				}}
				className="space-y-4">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Judul
                </label>
                <input
                    type="text"
                    defaultValue={selectedPost.title}
						  onChange={(e) => setEditedPost({
								...editedPost,
								title: e.target.value	
						  })}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-yellow-500"
                />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Isi
                </label>
                <textarea
                    defaultValue={selectedPost.content}
						  onChange={(e) => setEditedPost({
								...editedPost,
								content: e.target.value
						  })}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-yellow-500"
                    rows={4}
                ></textarea>
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Gambar (opsional)
                </label>
                <input type="file" className="w-full text-sm" />
                </div>

                <div className="flex justify-end gap-2 pt-4">
                <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                    Simpan Perubahan
                </button>
                </div>
            </form>

            {/* Tombol X */}
            <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
            >
                &times;
            </button>
            </div>
        </div>
        )}

        {/* Modal Konfirmasi Hapus */}
          {selectedToDelete && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
              <div className="bg-white w-full max-w-sm p-6 rounded shadow-lg text-center">
                <h2 className="text-xl font-semibold mb-4">Yakin hapus post ini?</h2>
                <p className="text-gray-700 mb-4">
                  {selectedToDelete.title}
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => setSelectedToDelete(null)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                  >
                    Batal
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        await fetch(`http://localhost:5000/api/posts/${selectedToDelete.id}`, {
                          method: 'DELETE',
                        });
                        await fetchPosts(); // Refresh list
                        setSelectedToDelete(null);
                         setNotification("Post berhasil dihapus!");
                          setTimeout(() => setNotification(""), 3000);
                      } catch (err) {
                        console.error('Gagal hapus post:', err);
                      }
                    }}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Ya, Hapus
                  </button>
                </div>
              </div>
            </div>
          )}

    </div>
  );
}

export default Home;
