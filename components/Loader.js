"use client";

export default function Loader({ text = "Processing..." }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      
      {/* Card */}
      <div className="bg-slate-900/80 border border-slate-700 rounded-2xl px-8 py-6 flex flex-col items-center gap-4 shadow-2xl">
        
        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>

        {/* Text */}
        <p className="text-white text-sm font-medium animate-pulse">
          {text}
        </p>

      </div>
    </div>
  );
}