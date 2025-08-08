import React from "react";
import dayjs from "../utils/dayjsConfig";

export default function PostList({ posts,currentUserId, isLoggedIn, onEdit, onDelete }) {
  if (posts.length === 0) {
    return <p className="text-gray-600 text-center">Tidak ada postingan.</p>;
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.id} className="border p-4 rounded-lg shadow-sm bg-gray-50">
          <h2 className="text-lg font-semibold">{post.title}</h2>
          <p className="text-gray-700 mt-1">{post.content}</p>
          <div className="text-sm text-gray-500 mt-2">
            Diposting {dayjs(post.createdAt).fromNow()} oleh{" "}
            {post.user?.username || `User #${post.userId}`}
          </div>
          {isLoggedIn && post.userId === currentUserId && (
            <div className="flex gap-2 mt-4">
              <button
                className="px-3 py-1 text-sm bg-yellow-400 text-white rounded hover:bg-yellow-500"
                onClick={() => onEdit(post)}
              >
                Edit
              </button>
              <button
                className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                onClick={() => onDelete(post)}
              >
                Hapus
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
