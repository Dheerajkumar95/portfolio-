import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { WHATSAPP_GREETING, WHATSAPP_URL } from "../constants";

// Floating chat button. A greeting pops out beside it, then leaves so it never blocks the page.
const WhatsAppButton = () => {
  const [greeting, setGreeting] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setGreeting(true), 3000);
    const hide = setTimeout(() => setGreeting(false), 13000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  // Without a number the live site hides the button. While developing, it shows what is missing.
  if (!WHATSAPP_URL && !import.meta.env.DEV) return null;
  const href = WHATSAPP_URL || "#contact";
  const text = WHATSAPP_URL ? WHATSAPP_GREETING : "Add your number to WHATSAPP in src/constants.js";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-end gap-3">
      {greeting && (
        <div className="bubble relative mb-2 max-w-[14.4rem] rounded-3xl rounded-br-md bg-white text-ink shadow-xl shadow-black/40">
          <a
            href={href}
            target={WHATSAPP_URL ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="block py-3.5 pl-5 pr-10 leading-snug"
          >
            {text}
          </a>
          <button
            type="button"
            aria-label="Hide this message"
            onClick={() => setGreeting(false)}
            className="absolute right-1.5 top-1.5 rounded-full p-2 text-ink/60 hover:text-ink"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
      )}
      <a
        href={href}
        target={WHATSAPP_URL ? "_blank" : undefined}
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="press flex h-14 w-14 shrink-0 sm:h-16 sm:w-16 side:h-12 side:w-12 items-center justify-center rounded-full bg-[#25D366] text-4xl text-white shadow-xl shadow-black/40 ring-1 ring-white/30"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </div>
  );
};

export default WhatsAppButton;
