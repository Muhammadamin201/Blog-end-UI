"use client";

import { useState } from "react";

type Post = {
  _id: string;
  title: string;
  text: string;
  author?: {
    username: string;
  } | null;
};

export default function PostsClient({
  posts,
}: {
  posts: Post[];
}) {
  const [editingId, setEditingId] = useState<string | null>(
    null,
  );
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  async function handleEdit(id: string) {
    const res = await fetch(`/api/posts/${id}`);
    const data = await res.json();

    if (res.ok) {
      setTitle(data.title);
      setText(data.text);
      setEditingId(id);
    }
  }

  async function handleSave(id: string) {
    const res = await fetch(`/api/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, text }),
    });

    if (res.ok) {
      window.location.reload();
    } else {
      const data = await res.json();
      alert(data.message);
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto px-4">
      {posts.map((post) => (
        <div
          key={post._id}
          className="border p-5 rounded-xl"
        >
          {editingId === post._id ? (
            <div className="space-y-4">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full border p-3 rounded-lg"
              />

              <button
                onClick={() => handleSave(post._id)}
                className="bg-lime-500 px-4 py-2 rounded-lg"
              >
                Saqlash
              </button>

              <button
                onClick={() => setEditingId(null)}
                className="bg-gray-300 px-4 py-2 rounded-lg"
              >
                Bekor qilish
              </button>
            </div>
          ) : (
            <>
              <h2 className="font-bold text-xl">
                {post.title}
              </h2>

              <p className="my-3">{post.text}</p>

              <p className="text-gray-500">
                Muallif: {post.author?.username}
              </p>

              <button
                onClick={() => handleEdit(post._id)}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg mt-4"
              >
                Edit
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
