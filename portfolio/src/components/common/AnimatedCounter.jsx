import { useEffect, useRef, useState } from "react";
import { useCountUp } from "../../hooks/useCountUp";

export default function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const display = useCountUp(value, active);

  return (
    <span className="stat-value" ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span>{display.toLocaleString("en-IN")}</span>
      {suffix ? <span className="suffix">{suffix}</span> : null}
    </span>
  );
}
