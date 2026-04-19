// app/check-user/page.js

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import connectDb from "@/db/Connectdb";
import User from "@/models/User";

export default async function CheckUser() {
  const session = await getServerSession();

  if (!session) {
    redirect("/");
  }

  await connectDb();

  const user = await User.findOne({
    email: session.user.email,
  });

  if (!user?.isProfileComplete) {
    redirect("/onboarding"); // 🔥 form page
  }

  redirect("/"); // normal flow
}