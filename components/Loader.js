"use client";

export default function Loader({ text = "Processing..." }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-md">
      {/* Card */}
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-neutral-100 bg-white px-10 py-8 shadow-[0_2px_8px_rgba(0,0,0,0.02),0_20px_60px_-15px_rgba(0,0,0,0.12)] animate-[fadeIn_0.3s_ease-out]">
        {/* Spinner */}
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-neutral-200"></div>
          <div className="absolute inset-0 rounded-full border-2 border-neutral-900 border-t-transparent animate-spin"></div>
        </div>

        {/* Text */}
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
          {text}
        </p>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.96);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}