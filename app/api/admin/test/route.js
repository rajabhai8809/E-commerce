import { requireAdmin } from "@/lib/requireAdmin";

export async function GET() {
    const auth = await requireAdmin();

    if (!auth.authorized){
       return Response.json(
        {error: auth.error},
        {status: auth.status},
       )
    }

    return Response.json(
        {
            Success: true,
            message: "Admin access garented"
        }
    )
}