import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-screen bg-[#050914] text-white flex flex-col items-center justify-center px-6 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-96 h-96 rounded-full bg-yupo-blue/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.85) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-32 h-32 flex items-center justify-center mb-5">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute inset-0 w-full h-full animate-spin"
            style={{ animationDuration: "2.4s" }}
          >
            <circle
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="3"
            />
            <circle
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="#FACC15"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="150 420"
            />
          </svg>

          <div className="relative w-20 h-20 rounded-full overflow-hidden ring-2 ring-white/15 shadow-xl">
            <Image
              src="/images/logo/YUP-O_LOGO.png"
              alt="YUP-O Logo"
              fill
              priority
              sizes="80px"
              className="object-cover scale-[1.05]"
            />
          </div>
        </div>

        <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-gray-400">
          Loading...
        </span>
      </div>
    </div>
  );
}