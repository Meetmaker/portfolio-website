import SectionHeader from "./SectionHeader";

interface EduItem {
  period: string;
  degree: string;
  school: string;
  desc: string;
}

const education: EduItem[] = [
  {
    period: "2025 — 2027",
    degree: "Pursing Master of Science (Msc)",
    school: "Charusat University, Anand",
    desc: "Specialization in Information Technology. CGPA:  / 10. ",
  },
  {
    period: "2022 — 2025",
    degree: "Bachelor of Computer Applications (BCA)",
    school: "CVMU University, Anand",
    desc: "Specialization in Computer Applications. CGPA:  8.43/ 10. ",
  },
  {
    period: "2020 — 2022",
    degree: "Higher Secondary School (12th — Commerce)",
    school: "Shree Swaminarayan Gurukul Vidyalaya, Surat",
    desc: "Scored 64.27% in HSC Board.",
  },
  {
    period:"",
    degree:"Secondary School ",
    school:"Shree Swaminarayan Gurukul Vidyalaya, Surat",
    desc:"Scored 56.33% in SSC Board.",
  },
];

export default function Education() {
  return (
    <section id="education" className="px-10 py-20 bg-white">
      <SectionHeader eyebrow="My Academic Path" title="Education" />

      <div className="relative pl-7">
        {/* Vertical line */}
        <div
          className="absolute left-[6px] top-2 bottom-2 w-px opacity-35"
          style={{ background: "var(--gold)" }}
        />

        {education.map((item, i) => (
          <div key={i} className="relative mb-9 last:mb-0">
            {/* Dot */}
            <div
              className="absolute -left-[25px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#F8F5EF]"
              style={{ background: "var(--gold)" }}
            />

            <p
              className="text-xs tracking-[1px] uppercase font-medium mb-1"
              style={{ color: "var(--gold)" }}
            >
              {item.period}
            </p>
            <h3
              className="font-playfair text-lg font-semibold mb-0.5"
              style={{ color: "var(--navy)" }}
            >
              {item.degree}
            </h3>
            <p className="text-sm text-[#374151] mb-1.5">{item.school}</p>
            <p className="text-[13px] text-[#6B7280]">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
