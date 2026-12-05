import { logoutAction } from "@/app/actions/auth";
import {
  clearLoginCookies,
  getCurrentUser,
} from "@/lib/auth";
import Link from "next/link";
import { connection } from "next/server";
import React from "react";

const Navbar = async () => {
  await connection();
  const user = await getCurrentUser();

  const handleLogout = async () => {
    await clearLoginCookies();
  };

  return (
    <div className=" py-5 px-30 flex justify-between items-center shadow-indigo shadow-xl">
      <Link
        className="text-3xl font-extrabold text-indigo-600"
        href={"/"}
      >
        BlogSite
      </Link>
      <nav className="flex items-center gap-4">
        <Link
          className="font-bold text-indigo-600 text-[20px]"
          href={"/"}
        >
          Maqolalar
        </Link>
        {user ? (
          <>
            <Link
              className="font-bold text-indigo-600 text-[20px]"
              href={"/add-post"}
            >
              Maqola qo'shish
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className=" font-bold text-white text-[20px] bg-indigo-800 py-2 px-2 rounded-2xl"
              >
                Tizimdan chiqish
              </button>
            </form>
          </>
        ) : (
          <>
            <Link
              className="font-bold text-indigo-600 text-[20px]"
              href={"/login"}
            >
              Tizimga kiring
            </Link>
            <Link
              className="font-bold text-white text-[20px] bg-indigo-800 py-2 px-2 rounded-2xl"
              href={"/register"}
            >
              Ro'yxatdan o'tish
            </Link>
          </>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
