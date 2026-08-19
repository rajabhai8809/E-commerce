import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import connectDb from "@/db/Connectdb";
import User from "@/models/User";

export default async function CheckUser({ searchParams }) {
  const session = await getServerSession();

  if (!session) {
    redirect("/");
  }

  await connectDb();

  const user = await User.findOne({
    email: session.user.email,
  });

  const params = await searchParams;


  if (!user?.isProfileComplete) {
    redirect("/onboarding");
  }

  redirect("/");
}