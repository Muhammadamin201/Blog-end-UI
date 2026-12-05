"use client";

import { useState } from "react";

export default function Home() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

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

    if (res.ok) {
      alert(data.message);
      setTitle("");
      setText("");
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="border rounded-xl p-6 space-y-5"
      >
        <h1 className="text-3xl font-bold">Yangi maqola</h1>

        <input
          type="text"
          placeholder="Maqola sarlavhasi"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          placeholder="Maqola matni..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border p-3 rounded-lg min-h-60"
          required
        />

        <button
          type="submit"
          className="bg-lime-500 px-6 py-3 rounded-lg font-bold"
        >
          Maqolani joylash
        </button>
      </form>
    </div>
  );
}
