import SectionHeader from "./SectionHeader";

interface Project {
  badge: string;
  title: string;
  desc: string;
  tags: string[];
}

const projects: Project[] = [
  {
    badge: "PHP",
    title: "Library Management System",
    desc: "Developed a dynamic system with authentication and transaction management using PHP and MySQL. ",
    tags: ["HTML","CSS","JavaScript","PHP","MySQL"],
  },
  {
    badge:"PHP",
    title:"Event Management System",
    desc:"Developed a dynamic system with authentication and transaction management using PHP and MySQL.",
    tags:["HTML","CSS and Bootstrap","JavaScript","PHP","MySQL"],
  },
  {
    badge:"VB.NET",
    title:"Grocery Shop Management System",
    desc:"Built a VB.NET desktop application for managing inventory, billing, and sales, improving operational efficiency and accuracy.",
    tags:["VB.NET"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-10 py-20 bg-[#F8F5EF]">
      <SectionHeader eyebrow="My Work" title="Projects" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div
            key={p.title}
            className="project-card rounded border border-[#E5E7EB] overflow-hidden bg-[#F8F5EF]"
          >
            {/* Top accent bar */}
            <div
              className="h-2.5"
              style={{
                background:
                  "linear-gradient(90deg, var(--navy) 0%, var(--gold) 100%)",
              }}
            />
            <div className="p-5">
              <span
                className="inline-block text-[11px] tracking-[1px] uppercase font-medium px-2.5 py-0.5 rounded-sm mb-2.5"
                style={{
                  background: "rgba(196,154,60,0.12)",
                  color: "#8B6914",
                }}
              >
                {p.badge}
              </span>
              <h3
                className="font-playfair text-lg font-semibold mb-2 leading-snug"
                style={{ color: "var(--navy)" }}
              >
                {p.title}
              </h3>
              <p className="text-[13px] text-[#6B7280] leading-relaxed mb-4">
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-1.5 ">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-white border border-[#E5E7EB] text-[#6B7280] text-[11px] px-2 py-0.5 rounded-sm tracking-tight"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
