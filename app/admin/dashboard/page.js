import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import AdminDashboard from "./AdminDashboard";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authoptions);

  // User logged in nahi hai
  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  // User logged in hai lekin admin nahi hai
  if (session.user.role !== "admin") {
    redirect("/");
  }

  return <AdminDashboard />;
}