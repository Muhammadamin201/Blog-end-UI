import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "./db";
import { UserSchema } from "@/models/User";

type UserPayload = {
  id: string;
  email: string;
  username: string;
};

export async function tokenGenerator(payload: UserPayload): Promise<string> {
  console.log("SECRET:", !!process.env.SECRET);
  const token = jwt.sign(payload, process.env.SECRET as string, {
    expiresIn: "10d",
  });

  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 10,
  });

  return token;
}

export async function clearLoginCookies() {
  const cookieStore = await cookies();
  cookieStore.delete("token");
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  console.log(token);

  if (!token) return null;

  try {
    let user = jwt.verify(token, process.env.SECRET as string) as UserPayload;
    await connectDB();
    const foundeUser = await UserSchema.findById(user.id);

    if (!foundeUser) return null;

    return foundeUser;
  } catch {
    return null;
  }
}
