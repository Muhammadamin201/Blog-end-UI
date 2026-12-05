"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function Login() {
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
      "http://localhost:3000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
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
    setEmail("");
    setPassword("");
    router.push("/");
    router.refresh();
  };

  return (
    <>
      <div className="">
        <h1 className="text-indigo-600 font-bold text-5xl text-center">
          Tizimga kirish
        </h1>
        <form
          onSubmit={handeSubmit}
          className="border w-100 mx-auto py-5 px-5 mt-5 shadow-2xl shadow-indigo-500 flex flex-col items-center gap-5 rounded-3xl"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="rounded-2xl border w-full py-3 px-5 text-[17px]"
            placeholder="Elektron pochta..."
            autoComplete="email"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="rounded-2xl border w-full py-3 px-5 text-[17px]"
            placeholder="O'ron..."
            autoComplete="current-password"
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
            {sent ? "Yuborilmoqda..." : "Tizimga kirish"}
          </button>

          <Link href={"/register"}>
            Agar ro'yxatdan o'tmagan bo'lsangiz ro'yxatdan
            o'ting
          </Link>
        </form>
      </div>
    </>
  );
}

export default Login;
