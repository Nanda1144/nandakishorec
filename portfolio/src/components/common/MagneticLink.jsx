import { useMagnetic } from "../../hooks/useMagnetic";

export default function MagneticLink({
  href,
  className = "btn btn--primary",
  children,
  download,
  target,
  rel,
  onClick,
  ariaLabel,
}) {
  const ref = useMagnetic(0.18);

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      download={download}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
