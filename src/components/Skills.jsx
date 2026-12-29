import { FiCloud, FiDatabase, FiMonitor, FiSmartphone, FiTool } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { skills } from "../constants";
import SlideIn from "./SlideIn";

const icons = {
  screen: FiMonitor,
  database: FiDatabase,
  phone: FiSmartphone,
  cloud: FiCloud,
  spark: HiSparkles,
  tool: FiTool,
};

const Skills = () => (
  <section id="skills" className="screen wrap py-12 desk:py-3">
    <h2 className="section-title text-center sm:text-left">Skills</h2>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map(({ title, icon, color, items }, i) => {
        const Icon = icons[icon];
        return (
          <SlideIn key={title} delay={(i % 3) * 100}>
            <div className="tilt glass round-card h-full p-6 desk:py-5">
              <div className="flex items-center justify-center gap-4 sm:justify-start">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-[26%] text-2xl"
                  style={{ backgroundColor: color }}
                >
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold">{title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                {items.map((item) => (
                  <li key={item} className="rounded-full bg-white/10 px-3 py-1 font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </SlideIn>
        );
      })}
    </div>
  </section>
);

export default Skills;
