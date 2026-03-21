import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center gap-16 px-10 pt-[90px] pb-20 overflow-hidden bg-[#F8F5EF]"
    style={{ background: "white", color: "black" }}
    >
      {/* Decorative circle */}
      <div
        className="absolute -top-16 -right-16 w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{ border: "60px solid rgba(196,154,60,0.08)" }}
      />

      {/* Avatar */}
      <div
        className="w-40 h-40 rounded-full flex items-center justify-center shrink-0 font-playfair text-5xl font-semibold tracking-widest"
        style={{
          background: "#0B1F3A",
          border: "5px solid var(--gold)",
          color: "var(--white)",
        }}
      >
        MP
      </div>

      {/* Content */}
      <div className="flex-1">
        <span
          className="inline-block text-xs tracking-[2px] uppercase font-medium px-3.5 py-1 rounded-sm mb-4"
          style={{
            background: "rgba(114, 102, 180, 0.11)",
            color: "var(--gold-light)",
          }}
        >
          Open to Opportunities
        </span>

        <h1 className="font-playfair text-[42px] font-semibold leading-tight mb-2.5">
          Meet{" "}
          <span style={{ color: "var(--gold-light)" }}>Patel</span>
        </h1>

        <p className="text-[#94A3B8] text-[15px] mb-7 max-w-[480px]">
          Final-year Msc-(IT) student at Charusat University · Aspiring Information 
          Technology  Strong foundation in .NET Framework, leveraging data to build smart, scalable solutions.
        </p>

        <div className="flex gap-3.5 flex-wrap">
          <Link
            href="#contact"
            className="px-7 py-[11px] rounded-sm text-lg font-medium tracking-tight transition-colors"
            style={{ background: "var(--gold)", color: "var(--navy)" }}
          >
            Hire Me
          </Link>
          <Link
            href="#projects"
            className="px-7 py-[11px] rounded-sm text-sm font-normal text-white transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.25)" }}
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
