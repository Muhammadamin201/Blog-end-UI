"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
      "http://localhost:3000/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      setError(data.massage);
    }

    localStorage.setItem("email", email);
    setSent(false);
    setUsername("");
    setEmail("");
    setPassword("");
    router.push("/verify");
    router.refresh();
  };
  return (
    <>
      <h1 className="text-indigo-600 font-bold text-5xl text-center">
        Ro'yxatdan o'tish
      </h1>
      <form
        onSubmit={handeSubmit}
        className="border w-100 mx-auto py-5 px-5 mt-5 shadow-2xl shadow-indigo-500 flex flex-col items-center gap-5 rounded-3xl"
      >
        <input
          type="text"
          className="rounded-2xl border w-full py-3 px-5 text-[17px]"
          placeholder="Foydanuvchi nomi..."
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          required
        />
        <input
          type="email"
          className="rounded-2xl border w-full py-3 px-5 text-[17px]"
          placeholder="Elektron pochta..."
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <input
          type="password"
          className="rounded-2xl border w-full py-3 px-5 text-[17px]"
          placeholder="O'ron..."
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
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
          {sent
            ? "Yuborilmoqda..."
            : "Ro'yxatdan o'tish..."}
        </button>
        <Link href={"/login"}>
          Agar ro'yxatdan o'tgan bo'lsangiz tizimga kiring.
        </Link>
      </form>
    </>
  );
}

export default Register;
