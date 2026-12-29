import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const socials = [
  ["Instagram", "https://www.instagram.com/shersah2222/", FaInstagram],
  ["Facebook", "https://www.facebook.com/Shersah2222/", FaFacebookF],
  ["X", "https://x.com/SHER_SAH_2222/", FaTwitter],
];

const Footer = () => (
  <footer className="wrap flex flex-col items-center justify-between sm:flex-row gap-4 py-8 text-mist">
    <p>© {new Date().getFullYear()} Dheeraj Kumar</p>
    <div className="flex gap-2">
      {socials.map(([label, href, Icon]) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-xl hover:text-white"
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  </footer>
);

export default Footer;
