import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import AppIcon from "./AppIcon";
import SlideIn from "./SlideIn";
import StoreLinks from "./StoreLinks";

const arrow =
  "flex h-12 w-12 items-center justify-center glass shrink-0 rounded-full text-2xl transition-transform active:scale-90 hover:bg-white/20 disabled:opacity-30";

// A row of cards that slides sideways by arrow, swipe or trackpad.
// On a phone the cards turn in 3D as they pass, and the arrows sit below with a counter.
const AppDeck = ({ title, apps }) => {
  const row = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [now, setNow] = useState(0);

  const update = useCallback(() => {
    const { scrollLeft, clientWidth, children } = row.current;
    const last = children[children.length - 1];
    setEdge({ start: scrollLeft < 8, end: scrollLeft + clientWidth > last.offsetLeft + last.offsetWidth - 8 });
    const step = children[0].offsetWidth + 20;
    setNow(Math.min(children.length - 1, Math.round(scrollLeft / step)));
    // How far each card is from the front: 0 is in front, 1 is one card to the right.
    [...children].forEach((card, i) => {
      const away = Math.max(-1, Math.min(1, i - scrollLeft / step));
      card.style.setProperty("--away", away.toFixed(3));
      card.style.setProperty("--far", Math.abs(away).toFixed(3));
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const slide = (direction) => {
    const card = row.current.firstElementChild.offsetWidth + 20;
    const count = Math.max(1, Math.floor(row.current.clientWidth / card));
    row.current.scrollBy({ left: direction * card * count, behavior: "smooth" });
  };

  const previous = (
    <button
      type="button"
      className={arrow}
      aria-label={`Previous: ${title}`}
      disabled={edge.start}
      onClick={() => slide(-1)}
    >
      <FiChevronLeft aria-hidden="true" />
    </button>
  );
  const next = (
    <button
      type="button"
      className={arrow}
      aria-label={`Next: ${title}`}
      disabled={edge.end}
      onClick={() => slide(1)}
    >
      <FiChevronRight aria-hidden="true" />
    </button>
  );
  const oneScreen = edge.start && edge.end;

  return (
    <div className="wrap">
      <div className="flex items-center justify-center gap-4 text-center sm:justify-between sm:text-left">
        <h3 className="text-3xl font-bold">{title}</h3>
        {!oneScreen && (
          <div className="hidden gap-2 sm:flex">
            {previous}
            {next}
          </div>
        )}
      </div>
      <ul
        ref={row}
        onScroll={update}
        className="deck no-bar relative -mx-3 mt-1 flex snap-x snap-mandatory scroll-px-3 gap-5 overflow-x-auto px-3 pb-5 pt-3 sm:pb-7"
      >
        {apps.map((app, i) => (
          <SlideIn
            as="li"
            key={app.name}
            from="right"
            delay={Math.min(i, 4) * 90}
            className={`deck-card shrink-0 snap-start ${i === now ? "now" : ""}`}
          >
            <div className="turn h-full">
              <article
                className="tilt tinted round-card relative isolate flex h-full min-h-[350px] flex-col items-center overflow-hidden p-6 text-center sm:items-start sm:text-left"
                style={{ "--tint": app.color || "#1D4FD7" }}
              >
                {/* The app's own icon, blurred, lights the top of the card. */}
                {app.icon && (
                  <img
                    src={app.icon}
                    alt=""
                    aria-hidden="true"
                    className="glow absolute -right-10 -top-16 -z-10 h-56 w-56 opacity-40 blur-3xl saturate-150"
                  />
                )}
                <AppIcon app={app} className="pop h-16 w-16 shadow-lg shadow-black/30 ring-1 ring-white/20" />
                <h4 className="come mt-5 font-display text-2xl font-bold leading-tight">{app.name}</h4>
                <p className="mt-1 text-white/85">{app.category}</p>
                <p className="mb-5 mt-3 leading-relaxed">{app.desc}</p>
                <StoreLinks app={app} compact className="mt-auto w-full" />
              </article>
            </div>
          </SlideIn>
        ))}
      </ul>
      {!oneScreen && (
        <div className="flex items-center gap-4 sm:hidden">
          {previous}
          <div className="flex-1 text-center" aria-live="polite">
            <p className="font-semibold tabular-nums">
              <span className="sr-only">{apps[now].name}, </span>
              {now + 1} <span className="text-mist">of {apps.length}</span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
              <div
                className="h-full origin-left rounded-full bg-marigold transition-transform duration-500"
                style={{ transform: `scaleX(${(now + 1) / apps.length})` }}
              />
            </div>
          </div>
          {next}
        </div>
      )}
    </div>
  );
};

export default AppDeck;
