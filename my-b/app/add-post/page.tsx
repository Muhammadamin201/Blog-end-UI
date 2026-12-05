"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPost() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, text }),
    });

    const data = await res.json();

    setMessage(data.message);

    if (res.ok) {
      router.push("/");
      router.refresh();
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="border rounded-xl p-6 space-y-5"
      >
        <h1 className="text-2xl font-bold">
          Yangi maqola qo'shish
        </h1>

        <input
          type="text"
          placeholder="Maqola sarlavhasi"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg p-3"
          required
        />

        <textarea
          placeholder="Maqola matni..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border rounded-lg p-3 min-h-52"
          required
        />

        <button
          type="submit"
          className="bg-lime-500 hover:bg-lime-600 px-5 py-3 rounded-lg font-bold"
        >
          Maqolani saqlash
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}
