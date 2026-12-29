import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiChevronLeft, FiFileText, FiMail } from "react-icons/fi";
import { CV_URL, GITHUB_URL, LINKEDIN_URL, featuredApps, liveApps } from "../constants";
import AppIcon from "./AppIcon";
import StoreLinks from "./StoreLinks";

const dock = [
  ["GitHub", GITHUB_URL, FaGithub, "#24292F"],
  ["LinkedIn", LINKEDIN_URL, FaLinkedinIn, "#0A66C2"],
  ["CV", CV_URL, FiFileText, "#0F766E"],
  ["Contact", "#contact", FiMail, "#B4460F"],
];

// A phone home screen holding every live app. Tapping an icon opens its details.
const PhoneHome = () => {
  const [app, setApp] = useState(null);
  const [touched, setTouched] = useState(false); // the visitor has taken over
  const shot = app && featuredApps.find((item) => item.name === app.name)?.shots[0];

  // Short demo on load: open the three featured apps once, then go back home.
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = featuredApps.flatMap((item) => [
      [liveApps.find((live) => live.name === item.name), 2600],
      [null, 1100],
    ]);
    let timer;
    const play = (index) => {
      if (index === steps.length) return;
      setApp(steps[index][0]);
      timer = setTimeout(() => play(index + 1), steps[index][1]);
    };
    timer = setTimeout(() => play(0), 2200);
    return () => clearTimeout(timer);
  }, [touched]);

  return (
    <div
      onPointerDown={() => setTouched(true)}
      onPointerEnter={() => setTouched(true)}
      onFocus={() => setTouched(true)}
      className="phone tilt mx-auto w-full rounded-[3.2rem] bg-[#070C1F] p-3 ring-1 ring-line"
    >
      <div className="phone-screen relative flex flex-col overflow-clip rounded-[2.6rem] bg-[#3450B8]">
        <div
          aria-hidden="true"
          className="drift absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#4C6BE0]"
        />
        <div
          aria-hidden="true"
          className="drift absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-[#2A3F97]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-[#070C1F]"
        />

        {app ? (
          <div
            key={app.name}
            className="relative flex flex-1 animate-open flex-col min-h-0 bg-panel px-5 pb-5 pt-11 side:pr-[46%] side:pt-6"
          >
            <button
              type="button"
              autoFocus={touched}
              onClick={() => setApp(null)}
              className="-ml-2 inline-flex items-center gap-1 self-start rounded-full py-2 pr-3 font-semibold text-marigold hover:text-white"
            >
              <FiChevronLeft className="text-xl" aria-hidden="true" /> All apps
            </button>
            {shot ? (
              <>
                <div className="flex items-center gap-3">
                  <AppIcon app={app} className="h-12 w-12" />
                  <div>
                    <h2 className="text-xl font-bold leading-tight">{app.name}</h2>
                    <p className="text-sm text-mist">{app.category}</p>
                  </div>
                </div>
                {/* The whole screenshot is always visible, whatever the phone's height. */}
                <div className="my-3 flex min-h-0 flex-1 justify-center side:absolute side:inset-y-4 side:right-5 side:my-0 side:w-[40%]">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="shot-up h-full w-auto rounded-[1.1rem] border-4 border-[#070C1F]"
                  />
                </div>
                <StoreLinks app={app} compact className="side:mt-auto" />
              </>
            ) : (
              <>
                <AppIcon
                  app={app}
                  className="mt-4 h-20 w-20 tiny:mt-1 tiny:h-14 tiny:w-14 side:absolute side:right-[13%] side:top-1/2 side:mt-0 side:h-28 side:w-28 side:-translate-y-1/2"
                />
                <h2 className="mt-5 text-3xl tiny:mt-3 tiny:text-2xl side:mt-1 side:text-xl font-bold leading-tight">
                  {app.name}
                </h2>
                <p className="mt-1 text-mist">{app.category}</p>
                <p className="mt-5 leading-relaxed tiny:mt-3 tiny:text-sm side:mt-2 side:text-sm">
                  {app.desc}
                </p>
                <StoreLinks app={app} compact className="mt-auto" />
              </>
            )}
          </div>
        ) : (
          <>
            <ul className="relative grid flex-1 grid-cols-4 no-bar min-h-0 content-start overflow-y-auto gap-x-0.5 gap-y-4 px-3.5 pt-14 low:gap-y-2.5 low:pt-11 side:grid-cols-7 side:gap-y-2.5 side:pt-10">
              {liveApps.map((item, i) => (
                <li key={item.name} className="icon-drop" style={{ animationDelay: `${i * 45}ms` }}>
                  <button
                    type="button"
                    onClick={() => setApp(item)}
                    aria-label={item.name}
                    className="group flex w-full flex-col items-center gap-1.5 rounded-xl"
                  >
                    <AppIcon
                      app={item}
                      className="h-[3.6rem] w-[3.6rem] side:h-12 side:w-12 transition-transform group-hover:scale-105 group-active:scale-95"
                    />
                    <span className="whitespace-nowrap text-center text-[0.68rem] tiny:text-[0.6rem] font-medium leading-tight text-white">
                      {item.short || item.name}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <ul className="relative mx-3 mb-3 grid grid-cols-4 rounded-[2rem] bg-white/20 px-2 py-3 side:py-1.5">
              {dock.map(([label, href, Icon, color]) => (
                <li key={label} className="flex justify-center">
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    target={href.startsWith("#") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex h-14 w-14 side:h-11 side:w-11 items-center justify-center rounded-[22%] text-2xl text-white"
                    style={{ backgroundColor: color }}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

export default PhoneHome;
