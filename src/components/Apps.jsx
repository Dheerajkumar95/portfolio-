import { APP_STORE_URL, PLAY_STORE_URL, featuredApps, liveApps } from "../constants";
import { software } from "../add-here";
import AppDeck from "./AppDeck";
import AppIcon from "./AppIcon";
import SlideIn from "./SlideIn";
import StoreLinks from "./StoreLinks";

const byName = Object.fromEntries(liveApps.map((app) => [app.name, app]));

// One app per screen on a computer. Both phones are always shown whole.
const Featured = ({ item, index }) => {
  const app = byName[item.name];
  return (
    <div className="screen wrap py-3">
      {index === 0 && <h2 className="section-title mb-6 text-center sm:text-left">Live apps</h2>}
      <SlideIn from={index % 2 ? "right" : "left"}>
        <article
          className="feature tilt tinted round-card grid items-center gap-8 p-6 sm:p-10 side:grid-cols-2 side:gap-5 side:p-4 lg:grid-cols-2 desk:py-8"
          style={{ "--tint": item.color }}
        >
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-3 sm:justify-start">
              <AppIcon app={app} className="h-12 w-12" />
              <p className="text-lg font-semibold">{app.name}</p>
            </div>
            <h3 className="mt-5 text-balance text-[1.7rem] font-bold leading-tight tracking-tight sm:text-3xl lg:text-5xl side:mt-3 side:text-2xl">
              {item.title}
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-white/90 side:mt-2 side:text-sm">{item.text}</p>
            <StoreLinks app={app} className="mt-6 side:mt-3" />
          </div>
          <div className="flex min-h-0 items-center justify-center gap-4 sm:gap-6 lg:h-full">
            {item.shots.map((shot) => (
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                className="feature-shot rounded-[1.4rem] border-[5px] border-[#070C1F] shadow-xl shadow-black/30"
              />
            ))}
          </div>
        </article>
      </SlideIn>
    </div>
  );
};

const link = "inline-block py-1 text-paper underline underline-offset-4 hover:text-marigold";

const Apps = () => (
  <section id="apps">
    {featuredApps.map((item, i) => (
      <Featured key={item.name} item={item} index={i} />
    ))}
    <div className="screen py-10 desk:py-3">
      <AppDeck title="All live apps" apps={liveApps} />
      <p className="wrap mt-6 text-center text-mist sm:mt-2 sm:text-left">
        See PyTech Digital on{" "}
        <a className={link} href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
          Google Play
        </a>{" "}
        and the{" "}
        <a className={link} href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
          App Store
        </a>
        .
      </p>
    </div>
    {software.length > 0 && (
      <div id="software" className="screen py-10 desk:py-3">
        <AppDeck title="Websites and software" apps={software} />
      </div>
    )}
  </section>
);

export default Apps;
