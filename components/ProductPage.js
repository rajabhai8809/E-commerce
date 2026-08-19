"use client";
import { ChevronRight } from "lucide-react";
import Navbar from "./Navbar";
import Script from "next/script";
import { useSession } from "next-auth/react";
import { initiate } from "@/actions/useractions";
import Loader from "./Loader";
import { useRouter } from "next/navigation";

const ProductPage = ({ product }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  // Page loading
  if (status === "loading") {
    return <Loader />;
  }

  // 🛡️ Safety
  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  const pay = async ({ amount }) => {
    if (!session) {
      sessionStorage.setItem(
        "callbackUrl",
        `/product/${product._id}`
      );

      router.replace("/login");
      return;
    }
    let a = await initiate(
      product._id,
      amount,
      session.user.email
    );
    let orderid = a.id;
    var options = {
      key: process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard
      amount: amount, // Amount is in currency subunits.
      currency: "INR",
      name: "Ecommerce",
      description: "Test Transaction",
      image: session.user.image,
      order_id: orderid, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      callback_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/razorpay`,
      handler: async function (response) {
        const formData = new FormData();

        formData.append("razorpay_order_id", response.razorpay_order_id);
        formData.append("razorpay_payment_id", response.razorpay_payment_id);
        formData.append("razorpay_signature", response.razorpay_signature);

        const res = await fetch("/api/razorpay", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        if (data.success) {
          router.replace("/success");
        } else {
          alert("Payment Verification Failed");
        }
      },
      modal: {
        ondismiss: function () {
          alert("Payment Cancelled");
        },
      },
      prefill: {
        name: session.user.name,
        email: session.user.email,
        contact: session.user.phone,
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };
    var rzp1 = new Razorpay(options);
    rzp1.open();
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <Navbar forcescrolled={true} />

      <div className="min-h-screen bg-white text-black font-sans">
        <main className="pt-16 md:pt-20 grid grid-cols-1 md:grid-cols-12 max-w-[1920px] mx-auto">
          {/* 🔥 LEFT IMAGE */}
          <section className="md:col-span-7">
            <div className="relative h-[60vh] sm:h-[70vh] md:h-screen md:sticky md:top-16">
              <img
                src={product.image?.split(",")[0] || "/fallback.jpg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </section>

          {/* 🔥 RIGHT DETAILS */}
          <section className="md:col-span-5 lg:col-span-4 px-5 sm:px-8 py-8 md:px-12 md:py-20 lg:px-16 flex flex-col md:sticky md:top-16 h-fit">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 mb-6 md:mb-8">
              <span className="shrink-0">Products</span>
              <ChevronRight size={10} className="shrink-0" />
              <span className="text-black truncate">{product.name}</span>
            </nav>

            {/* Product Info */}
            <div className="mb-4">
              <span className="text-[10px] tracking-[0.2em] text-gray-500 uppercase break-all">
                ID: {product._id}
              </span>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-serif mt-2 mb-2 leading-snug">
                {product.name}
              </h2>

              <p className="text-base sm:text-lg font-medium">
                ₹{Number(product.price).toLocaleString("en-IN")}
              </p>

              <p className="text-[10px] text-gray-400 mt-1 uppercase">
                (incl. of all taxes)
              </p>
            </div>

            {/* Description */}
            <div className="mt-6 md:mt-8 space-y-6">
              <p className="text-sm leading-relaxed text-gray-700">
                {product.description}
              </p>

              {/* Button */}
              <button
                onClick={() => pay({ amount: product.price })}
                className="w-full cursor-pointer bg-black text-white py-3.5 sm:py-4 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-zinc-800 transition-all duration-300"
              >
                Pay Now
              </button>

              {/* Details */}
              <div className="pt-8 md:pt-10 border-t border-gray-100 space-y-4">
                <details className="group cursor-pointer">
                  <summary className="list-none flex justify-between items-center text-[11px] uppercase tracking-widest font-medium">
                    Product Details
                    <ChevronRight
                      size={14}
                      className="group-open:rotate-90 transition-transform shrink-0"
                    />
                  </summary>

                  <div className="mt-4 text-sm text-gray-600 space-y-2">
                    <p>• Premium Quality</p>
                    <p>• Stylish Design</p>
                    <p>• Long Lasting Material</p>
                  </div>
                </details>

                <div className="h-[1px] bg-gray-100 w-full" />

                <div className="flex justify-between items-center text-[11px] uppercase tracking-widest font-medium cursor-pointer">
                  Delivery & Returns
                  <ChevronRight size={14} className="shrink-0" />
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default ProductPage; 