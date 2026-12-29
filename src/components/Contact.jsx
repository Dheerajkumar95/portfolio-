import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from "../constants";

const direct = [
  [EMAIL && `mailto:${EMAIL}`, FiMail, "Email"],
  [WHATSAPP_URL, FaWhatsapp, "WhatsApp"],
  [LINKEDIN_URL, FaLinkedinIn, "LinkedIn"],
  [GITHUB_URL, FaGithub, "GitHub"],
].filter(([href]) => href);

const field =
  "mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-paper focus:border-marigold focus:outline-none";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm("service_iwbuc6y", "template_wepb5zd", form.current, "CO4OvlHELa33T8Nqi")
      .then(() => {
        form.current.reset();
        setStatus("sent");
      })
      .catch((error) => {
        console.error("Error sending message:", error);
        setStatus("failed");
      });
  };

  return (
    <section id="contact" className="screen grid bg-panel py-12 desk:py-4">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div className="text-center sm:text-left">
          <h2 className="section-title">Have an app or a role in mind?</h2>
          <p className="mx-auto mt-5 max-w-md sm:mx-0 text-lg leading-relaxed text-mist">
            Send me a message here, or reach me directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
            {direct.map(([href, Icon, label]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-line">
                <Icon aria-hidden="true" /> {label}
              </a>
            ))}
          </div>
        </div>
        <form ref={form} onSubmit={sendEmail} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              Your name
              <input type="text" name="name" autoComplete="name" required className={field} />
            </label>
            <label className="block">
              Your email
              <input type="email" name="email" autoComplete="email" required className={field} />
            </label>
          </div>
          <label className="block">
            Subject
            <input type="text" name="Subject" required className={field} />
          </label>
          <label className="block">
            Message
            <textarea name="message" rows="4" required className={field} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-main w-full disabled:opacity-60 sm:w-auto"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="min-h-6">
            {status === "sent" && "Message sent. I will reply by email."}
            {status === "failed" &&
              "The message was not sent. Check your connection and try again, or use LinkedIn."}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
