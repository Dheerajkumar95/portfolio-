import { useEffect, useRef, useState } from "react";

// Slides its content into place the first time it scrolls into view.
// from: "left" | "right" | "up". delay is in milliseconds.
const SlideIn = ({ as: Tag = "div", from = "up", delay = 0, className = "", children }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // The outer element stays still, so the observer measures its real position.
  return (
    <Tag ref={ref} className={`rise ${className}`}>
      <div
        className={`slide slide-${from} h-full ${shown ? "slide-shown" : ""}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </Tag>
  );
};

export default SlideIn;
