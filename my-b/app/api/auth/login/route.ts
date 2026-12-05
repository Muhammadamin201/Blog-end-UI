import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import { UserSchema } from "@/models/User";
import { sentCode } from "@/lib/mail";
import { tokenGenerator } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { massage: "Barcha maydonalarni to'ldiring" },
      { status: 400 },
    );
  }

  await connectDB();

  const foundUser = await UserSchema.findOne({ email });

  if (!foundUser) {
    return NextResponse.json(
      {
        massage: "Foydalanuchi topilmadi ro'yxatdan o'ting",
      },
      { status: 401 },
    );
  }

  const decode = await bcrypt.compare(password, foundUser.password);

  if (decode && foundUser.isVerified) {
    const token = await tokenGenerator({
      email: foundUser.email,
      username: foundUser.username,
      id: foundUser._id.toString(),
    });
    return NextResponse.json({ message: "Muvaffaqiyatli", token });
  } else if (decode && !foundUser.isVerified) {
    const randomCode = Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 9),
    ).join("");
    const twoMinutesAgo = new Date();
    twoMinutesAgo.setMinutes(twoMinutesAgo.getMinutes() - 2);
    foundUser.otp = randomCode;
    foundUser.otpTime = twoMinutesAgo;
    await foundUser.save();
    await sentCode(email, randomCode);
    return NextResponse.json({
      massage: "Emailingizga tasdiqlash kodi yuborildi",
    });
  } else {
    return NextResponse.json(
      {
        massage: "Parol noto'g'ri yoki tasdiqdan o'tmagansiz",
      },
      { status: 401 },
    );
  }
}
