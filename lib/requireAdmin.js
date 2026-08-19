import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";

export async function requireAdmin() {
    const session = await getServerSession(authoptions);
    const user = session?.user?.id;
    if (!user) {
        return {
            authorized: false,
            status: 401,
            error: "unauthorized",
        }
    }

    if (session?.user?.role !== "admin") {
        return {
            authorized: false,
            status: 403,
            error: "Forbidden"
        }
    }

    return {
        authorized: true,
        session,
    }
}