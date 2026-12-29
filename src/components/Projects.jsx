import { projects } from "../constants";
import SlideIn from "./SlideIn";

const link = "font-semibold underline underline-offset-4 hover:text-marigold";

const Projects = () => (
  <section id="projects" className="screen wrap py-12 desk:py-3">
    <h2 className="section-title text-center sm:text-left">Personal projects</h2>
    <p className="mx-auto mt-2 max-w-xl text-center text-lg text-mist sm:mx-0 sm:text-left">
      Built on my own to learn, with the source code open.
    </p>
    <ul className="mt-6 grid gap-5 md:grid-cols-2">
      {projects.map((project, i) => (
        <SlideIn as="li" key={project.id} from={i % 2 ? "right" : "left"}>
          <article className="tilt glass round-card h-full text-center sm:text-left p-5 desk:grid desk:grid-cols-[10rem_1fr] desk:gap-5 desk:p-4">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="aspect-[16/9] w-full rounded-2xl bg-panel object-cover object-top"
            />
            <div className="px-1 desk:px-0">
              <h3 className="mt-5 text-xl font-bold desk:mt-0">{project.title}</h3>
              <p className="mt-2 leading-relaxed text-mist desk:text-sm desk:leading-snug">
                {project.description}
              </p>
              <p className="mt-3 flex justify-center gap-6 sm:justify-start desk:mt-2">
                {project.webapp && (
                  <a className={link} href={project.webapp} target="_blank" rel="noopener noreferrer">
                    Open demo
                  </a>
                )}
                <a className={link} href={project.github} target="_blank" rel="noopener noreferrer">
                  Source code
                </a>
              </p>
            </div>
          </article>
        </SlideIn>
      ))}
    </ul>
  </section>
);

export default Projects;
