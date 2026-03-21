import { title } from "process";
import SectionHeader from "./SectionHeader";

const skillCategories = [
  {
    title:"Front-End Technology",
    skills:["HTML","CSS","JavaScript"],
  },
  {
    title: "Programming Languages",
    skills: ["C", "C++", "PHP","Java", "C#"],
  },
  {
    title: "Database Technology",
    skills:["MySQL","Oracle","Mongo DB"],
  },
  {
    title:"Hand on Framework",
    skills:[".NET Framework","Angular.JS","React.JS","Next.JS"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-10 py-20 bg-white">
      <SectionHeader eyebrow="What I Know" title="Skills" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skillCategories.map((cat) => (
          <div key={cat.title}>
            <h3 className="text-xs tracking-[1.5px] uppercase font-medium text-[#6B7280] mb-3.5 border-b border-[#E5E7EB] pb-2">
              {cat.title}
            </h3>
            <ul className="space-y-2.5">
              {cat.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: "var(--gold)" }}
                  />
                  <span className="text-sm text-[#374151]">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
