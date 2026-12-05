"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

function Verify() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const router = useRouter();

  const handeSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    setError("");
    setSent(true);

    const response = await fetch(
      "http://localhost:3000/api/auth/verify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: localStorage.getItem("email"),
          otp: code,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      setError(data.massage);
    }

    setSent(false);
    setCode("");
    router.push("/");
    router.refresh();
  };
  return (
    <>
      <h1 className="text-indigo-600 font-bold text-5xl text-center">
        Kodni tasdiqlash
      </h1>
      <form
        onSubmit={handeSubmit}
        className="border w-100 mx-auto py-5 px-5 mt-5 shadow-2xl shadow-indigo-500 flex flex-col items-center gap-5 rounded-3xl"
      >
        <input
          type="number"
          className="rounded-2xl border w-full py-3 px-5 text-[17px]"
          placeholder="O'ron..."
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
          }}
          required
        />
        <p className="text-red-600 font-bold text-center">
          {error}
        </p>
        <button
          disabled={sent}
          className={
            sent
              ? "bg-indigo-300 w-full py-4 rounded-4xl text-[17px] text-white"
              : "bg-indigo-500 w-full py-4 rounded-4xl text-[17px] text-white"
          }
        >
          {sent ? "Yuborilmoqda..." : "Tasdiqlash..."}
        </button>
      </form>
    </>
  );
}

export default Verify;
