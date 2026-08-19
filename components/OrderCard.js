"use client";

import Link from "next/link";

const OrderCard = ({ order }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="flex flex-col md:flex-row">
        {/* Product Image */}
        <div className="w-full md:w-52 h-52 bg-gray-100">
          <img
            src={order.product.image}
            alt={order.product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-semibold">
              {order.product.name}
            </h2>

            <p className="text-gray-500 mt-2">
              {order.product.description}
            </p>

            <h3 className="text-2xl font-bold mt-5">
              ₹{(order.amount / 100).toLocaleString("en-IN")}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div>
              <p className="text-xs text-gray-400 uppercase">
                Payment
              </p>

              <span
                className={`inline-flex mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                  order.paymentStatus === "paid"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>

            <div>
              <p className="text-xs text-gray-400 uppercase">
                Status
              </p>

              <span className="inline-flex mt-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                {order.orderStatus}
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 uppercase">
                Ordered On
              </p>

              <p className="text-sm font-medium">
                {new Date(order.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>

            <Link
              href={`/product/${order.product._id}`}
              className="bg-black text-white px-5 py-3 rounded-full text-xs tracking-widest hover:bg-zinc-800 transition"
            >
              VIEW PRODUCT
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;