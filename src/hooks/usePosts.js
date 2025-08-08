import { useState, useCallback } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [notification, setNotification] = useState("");

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3000);
  };

  const fetchPosts = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts");
      let data = res.data?.data ?? res.data;
      if (Array.isArray(data)) {
        setPosts(data);
      } else {
        console.error("Unexpected format:", res.data);
        setPosts([]);
      }
    } catch (err) {
      console.error("Error fetching posts:", err);
      setPosts([]);
    }
  }, []);

  const createPost = async (post) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("http://localhost:5000/api/posts", post, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts((prev) => [...prev, res.data?.data ?? res.data]);
      toast.success("Post berhasil ditambahkan!");
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert("Gagal menambah post.");
    }
  };

  const updatePost = async (id, post) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(`http://localhost:5000/api/posts/${id}`, post, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const updated = res.data?.data ?? res.data;
      setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      toast.success("Post berhasil diperbaharui!");
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert("Gagal update post.");
    }
  };

  const deletePost = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Post berhasil dihapus!");
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert("Gagal hapus post.");
    }
  };

  return {
    posts,
    notification,
    fetchPosts,
    createPost,
    updatePost,
    deletePost,
  };
}
