import SectionHeader from "./SectionHeader";

const stats = [
  { num: "8.4", label: "CGPA (Current)" },
  { num: "0", label: "Internships Completed" },
  { num: "3+", label: "Projects Completed" },
  { num: "2025", label: "Graduating Year" },
];

export default function About() {
  return (
    <section id="about" className="px-10 py-20 bg-[#F8F5EF] text-[#374151]">
      <SectionHeader eyebrow="Who I Am" title="About Me" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Text */}
        <div className="text-[15px] leading-[1.85] text-[#374151] space-y-4">
          <p>
            I am Meet Patel, a final-year Master of Science in Information Technology student at
            Charusat University, Changa. I am passionate about full-stack web development,
            software engineering, and leveraging data to build smart, scalable solutions.
          </p>
          <p>
            During my academic journey, I have developed live projects,
            and built a foundation in modern technologies like React, Node.js, databases.
            I enjoy turning complex problems into clean, functional software.
          </p>
          <p>
            I am a quick learner, detail-oriented, and thrive in collaborative environments.
            I am actively seeking entry-level roles in software development, full-stack engineering,
            or IT consulting where I can contribute meaningfully and grow with the team.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded text-center p-5 border border-[#E5E7EB]"
              style={{ background: "var(--cream)" }}
            >
              <span
                className="block font-playfair text-[28px] font-semibold"
                style={{ color: "var(--navy)" }}
              >
                {s.num}
              </span>
              <div className="text-xs text-[#6B7280] tracking-wide mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
