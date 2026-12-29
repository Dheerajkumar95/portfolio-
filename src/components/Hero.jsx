import { CV_URL, PHOTO_SIZE, liveApps } from "../constants";
import profileImage from "../assets/profile.jpg";
import PhoneHome from "./PhoneHome";

const onPlay = liveApps.filter((app) => app.android).length;
const onApple = liveApps.filter((app) => app.ios).length;

const Hero = () => (
  <section
    id="top"
    className="wrap grid items-center screen gap-12 py-10 lg:grid-cols-[1fr_350px] lg:gap-16 desk:py-3"
  >
    <div className="text-center sm:text-left">
      <div className="flex flex-col items-center gap-x-7 gap-y-4 sm:flex-row">
        <div className="float">
          <img
            src={profileImage}
            alt="Dheeraj Kumar"
            className="tilt photo aspect-square max-w-[60vw] rounded-full bg-white object-cover object-top ring-4 ring-white/20"
            style={{ width: `${PHOTO_SIZE / 16}rem` }}
          />
        </div>
        <p className="text-xl leading-snug">
          <span className="font-display text-3xl font-bold">Dheeraj Kumar</span>
          <br />
          <span className="text-mist">
            Full Stack Developer
            <br />
            at PyTech Digital
          </span>
        </p>
      </div>
      <h1 className="mt-5 text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
        I build apps and take them live.
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-mist">
        <strong className="font-semibold text-paper">
          {liveApps.length} of the apps I have worked on are live today
        </strong>
        , {onPlay} on Google Play and {onApple} on the App Store. I write the frontend and backend, set up
        hosting and domains, and see each release through store review.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
        <a href="#apps" className="btn-main">
          See the apps
        </a>
        <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-line">
          Download CV
        </a>
      </div>
    </div>
    <div>
      <PhoneHome />
      <p className="phone-note mt-3 text-center text-mist">Tap an icon to see the app</p>
    </div>
  </section>
);

export default Hero;
