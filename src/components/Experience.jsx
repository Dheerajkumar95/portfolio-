import { FiCheckCircle, FiCode, FiGlobe, FiRefreshCw, FiServer, FiUploadCloud } from "react-icons/fi";
import { education, experiences, liveApps } from "../constants";
import AppIcon from "./AppIcon";
import SlideIn from "./SlideIn";

const icons = {
  code: FiCode,
  server: FiServer,
  globe: FiGlobe,
  store: FiUploadCloud,
  test: FiCheckCircle,
  update: FiRefreshCw,
};

const DatePill = ({ children }) => (
  <p className="whitespace-nowrap rounded-full bg-black/25 px-4 py-1.5 text-sm font-medium">{children}</p>
);

// The current job: full-width card with what the work covers and a moving row of the apps.
const CurrentJob = ({ job }) => (
  <article className="tilt tinted round-card overflow-hidden" style={{ "--tint": job.color }}>
    <div className="p-6 text-center sm:px-9 sm:py-7 sm:text-left">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:flex-wrap">
        <p className="font-display text-2xl font-bold">PyTech Digital</p>
        <DatePill>{job.date}</DatePill>
      </div>
      <h3 className="mt-3 text-4xl font-bold tracking-tight">{job.role}</h3>
      <p className="mt-2 max-w-4xl leading-relaxed text-white/90">{job.desc}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {job.points.map(({ icon, title, text }, i) => {
          const Icon = icons[icon];
          return (
            <SlideIn as="li" key={title} delay={i * 90}>
              <div className="tilt h-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
                <p className="flex items-center justify-center gap-2.5 sm:justify-start font-semibold">
                  <Icon className="shrink-0 text-xl text-marigold" aria-hidden="true" /> {title}
                </p>
                <p className="mt-1 text-sm leading-snug text-white/85">{text}</p>
              </div>
            </SlideIn>
          );
        })}
      </ul>
    </div>
    <div className="border-t border-white/15 bg-black/15 px-7 py-4 sm:px-9" aria-hidden="true">
      <div className="belt-box overflow-hidden">
        <div className="belt flex w-max">
          {[...liveApps, ...liveApps].map((app, i) => (
            <AppIcon key={i} app={app} className="mr-4 h-11 w-11 shrink-0 ring-1 ring-white/20" />
          ))}
        </div>
      </div>
    </div>
  </article>
);

const PastJob = ({ job }) => (
  <article
    className="tilt tinted round-card flex h-full flex-col p-7 text-center sm:p-9 sm:text-left"
    style={{ "--tint": job.color }}
  >
    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:flex-wrap">
      <img src={job.logo} alt={job.company} className="h-12 w-36 object-contain sm:object-left" />
      <DatePill>{job.date}</DatePill>
    </div>
    <h3 className="mt-8 text-2xl font-bold sm:text-3xl">{job.role}</h3>
    <p className="mt-1 text-white/85">{job.company}</p>
    <p className="mb-8 mt-4 leading-relaxed">{job.desc}</p>
    <ul className="mt-auto flex flex-wrap justify-center gap-2 sm:justify-start">
      {job.skills.map((skill) => (
        <li
          key={skill}
          className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-medium"
        >
          {skill}
        </li>
      ))}
    </ul>
  </article>
);

const Experience = () => {
  const [current, ...past] = experiences;
  return (
    <section id="experience">
      <div className="screen wrap py-10 desk:py-3">
        <h2 className="section-title mb-4 text-center sm:text-left">Experience</h2>
        <SlideIn>
          <CurrentJob job={current} />
        </SlideIn>
      </div>
      <div className="screen wrap pb-10 desk:py-3">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {past.map((job, i) => (
            <SlideIn key={job.id} from={i % 2 ? "right" : "left"}>
              <PastJob job={job} />
            </SlideIn>
          ))}
          <SlideIn className="md:col-span-2">
            <div className="tilt glass round-card flex flex-col items-center justify-between gap-x-10 gap-y-3 p-7 text-center sm:flex-row sm:text-left sm:px-9">
              <div>
                <h3 className="text-2xl font-bold">{education.degree}</h3>
               <p className="mt-1 text-mist">{education.school}</p>
                 <p className="mt-3 inline-block rounded-full bg-marigold px-3 py-1 text-sm font-semibold text-ink">
                 {education.grade}
                </p>
              </div>
              <DatePill>{education.date}</DatePill>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
};

export default Experience;
