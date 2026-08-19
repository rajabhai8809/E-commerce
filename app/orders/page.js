import { getServerSession } from "next-auth";
import { authoptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { getOrders } from "@/actions/useractions";
import OrderCard from "@/components/OrderCard";

const OrdersPage = async () => {
  const session = await getServerSession(authoptions);

  if (!session) {
    redirect("/login");
  }

  const orders = await getOrders(session.user.email);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold">My Orders</h1>
          <p className="text-gray-500 mt-2">
            View and manage your recent orders.
          </p>
        </div>
      </div>

      {/* Orders */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <h2 className="text-3xl font-semibold">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mt-3">
              Looks like you haven't purchased anything yet.
            </p>

            <a
              href="/"
              className="inline-block mt-8 bg-black text-white px-8 py-3 rounded-full hover:bg-zinc-800 transition"
            >
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;