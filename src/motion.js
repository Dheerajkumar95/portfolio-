// Page motion that is not tied to one component. Started once from main.jsx.

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Every element with the class "tilt" leans towards the pointer or finger.
export const startTilt = () => {
  let current = null;

  const reset = () => {
    current?.classList.remove("tilt-on");
    current?.style.removeProperty("--rx");
    current?.style.removeProperty("--ry");
    current = null;
  };

  const lean = (event) => {
    const box = event.target.closest?.(".tilt");
    if (box !== current) reset();
    if (!box || calm()) return;
    current = box;
    const r = box.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    const most = Math.min(18, 3600 / r.width); // wide boxes lean less
    box.style.setProperty("--ry", `${x * most}deg`);
    box.style.setProperty("--rx", `${-y * most}deg`);
    box.style.setProperty("--lx", `${(x + 0.5) * 100}%`);
    box.style.setProperty("--ly", `${(y + 0.5) * 100}%`);
    box.classList.add("tilt-on");
  };

  const onTouchEnd = (event) => event.pointerType !== "mouse" && setTimeout(reset, 350);

  window.addEventListener("pointermove", lean, { passive: true });
  window.addEventListener("pointerdown", lean, { passive: true });
  window.addEventListener("pointerup", onTouchEnd);
  window.addEventListener("pointercancel", onTouchEnd);
  document.documentElement.addEventListener("mouseleave", reset);

  // Moving the handset moves the photo. iPhones do not send this without a pop-up, so there it only floats.
  let start = null;
  window.addEventListener("deviceorientation", ({ beta, gamma }) => {
    if (beta === null || gamma === null || calm()) return;
    start ??= { beta, gamma };
    const limit = (value) => Math.max(-14, Math.min(14, value));
    const root = document.documentElement.style;
    root.setProperty("--phone-ry", `${limit((gamma - start.gamma) * 0.6)}deg`);
    root.setProperty("--phone-rx", `${limit((start.beta - beta) * 0.6)}deg`);
  });
};

// On a computer one turn of the wheel glides to the next full section.
export const startSectionScroll = () => {
  const desk = window.matchMedia("(min-width: 1024px) and (min-height: 500px) and (orientation: landscape)");
  const time = 850;
  let moving = false;
  let lastTime = 0;
  let lastSize = 0;

  const glide = (to) => {
    moving = true;
    const from = window.scrollY;
    const began = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - began) / time);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      window.scrollTo({ top: from + (to - from) * eased, behavior: "instant" });
      if (t < 1) requestAnimationFrame(step);
      else moving = false;
    };
    requestAnimationFrame(step);
  };

  const go = (direction) => {
    const header = document.querySelector("header").offsetHeight;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    const stops = [...document.querySelectorAll(".screen")]
      .map((el) => Math.min(end, el.getBoundingClientRect().top + window.scrollY - header))
      .concat(end);
    const y = window.scrollY;
    const next =
      direction > 0 ? stops.find((stop) => stop > y + 8) : stops.reverse().find((stop) => stop < y - 8);
    if (next !== undefined) glide(Math.max(0, next));
  };

  // Boxes that scroll by themselves keep the wheel.
  const scrollsItself = (target) => {
    for (let el = target; el && el !== document.body; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY))
        return true;
    }
    return false;
  };

  window.addEventListener(
    "wheel",
    (event) => {
      const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (!desk.matches || calm() || event.ctrlKey || sideways || scrollsItself(event.target)) return;
      event.preventDefault();
      const size = Math.abs(event.deltaY);
      const paused = event.timeStamp - lastTime > 150;
      const fresh = paused || (size >= 15 && size >= lastSize); // not the fading tail of a trackpad swipe
      lastTime = event.timeStamp;
      lastSize = size;
      if (!moving && fresh && size > 1) go(Math.sign(event.deltaY));
    },
    { passive: false },
  );

  window.addEventListener("keydown", (event) => {
    if (!desk.matches || calm() || event.target.closest("input, textarea, a, button, .deck")) return;
    const direction = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[event.key];
    if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    if (!moving) go(direction);
  });
};
