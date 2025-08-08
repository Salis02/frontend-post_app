import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import usePosts from "../hooks/usePosts";
import PostList from "../components/PostList";
import PostFormModal from "../components/PostFormModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Home() {
  const { posts, fetchPosts, createPost, updatePost, deletePost } = usePosts();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = React.useState(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [isEdit, setIsEdit] = useState(false);
  const [postToDelete, setPostToDelete] = useState(null);
  const [editId, setEditId] = useState(null);

  //--- State untuk Search dan Pagination ---
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5; // Jumlah postingan per halaman

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
    fetchPosts();
  }, [fetchPosts]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    alert("Anda telah logout.");
    window.location.reload();
  };

  const handleCreateOrUpdate = (e) => {
    e.preventDefault();
    if (isEdit) {
      updatePost(editId, formData);
    } else {
      createPost(formData);
    }
    setFormData({ title: "", content: "" });
    setShowFormModal(false);
    setIsEdit(false);
  };

  // -- Filtering and Pagination Logic --
  const filteredPosts = posts.filter(
    post =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

  //Pagination Logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">

        <ToastContainer position="top-right" autoClose={4000} hideProgressBar={false} closeOnClick pauseOnHover draggable />

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Daftar Postingan</h1>
          <div className="flex gap-4">
            {isLoggedIn && (
              <button onClick={() => {
                setFormData({ title: "", content: "" });
                setEditId(null);
                setIsEdit(false);
                setShowFormModal(true);
              }} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                + Buat Post
              </button>
            )}
            {!isLoggedIn ? (
              <Link to="/login" className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-green-600">Login akun</Link>
            ) : (
              <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">Logout</button>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Cari postingan..."
          className="w-full mb-4 p-2 border rounded"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1); // reset ke halaman 1 kalau search
          }}
        />

        {/* List Post */}
        <PostList
          posts={currentPosts}
          // isLoggedIn={isLoggedIn}
          isLoggedIn={!!user}
          currentUserId={user?.id}
          onEdit={(post) => {
            setFormData({ title: post.title, content: post.content });
            setEditId(post.id);
            setIsEdit(true);
            setShowFormModal(true);
          }}
          onDelete={(post) => setPostToDelete(post)}
        />
      
      {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setCurrentPage(num)}
                className={`px-3 py-1 rounded ${
                  currentPage === num
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        )}

      </div>


      {showFormModal && (
        <PostFormModal
          isEdit={isEdit}
          formData={formData}
          setFormData={setFormData}
          onClose={() => {
            setShowFormModal(false);
            setFormData({ title: "", content: "" });
            setIsEdit(false);
            setEditId(null);
          }}
          onSubmit={handleCreateOrUpdate}
        />
      )}

      {postToDelete && (
        <ConfirmDeleteModal
          post={postToDelete}
          onCancel={() => setPostToDelete(null)}
          onConfirm={() => {
            deletePost(postToDelete.id);
            setPostToDelete(null);
          }}
        />
      )}
    </div>
  );
}
