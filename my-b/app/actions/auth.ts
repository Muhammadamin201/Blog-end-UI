"use server";

import { clearLoginCookies } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function logoutAction() {
  await clearLoginCookies();
  redirect("/login");
}
