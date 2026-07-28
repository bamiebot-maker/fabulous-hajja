import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const defaults = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...defaults} viewBox="0 0 32 32" {...props}>
      <path d="M26.8 5.2A14.9 14.9 0 0 0 3.4 23.1L1.3 30.7l7.8-2a15 15 0 0 0 7.1 1.8h.1A14.9 14.9 0 0 0 26.8 5.2Z" />
      <path d="M11.7 9.1c-.4-.9-.8-.9-1.2-.9h-1c-.4 0-.9.1-1.4.7-.5.5-1.8 1.8-1.8 4.4s1.9 5.1 2.1 5.4c.3.4 3.7 5.7 9.1 7.7 4.5 1.8 5.4 1.5 6.4 1.4 1-.1 3.1-1.3 3.5-2.5.4-1.2.4-2.2.3-2.5-.1-.2-.5-.4-1-.7l-3.7-1.8c-.5-.2-.9-.3-1.3.2l-1.8 2.2c-.3.4-.7.4-1.2.1-1.5-.7-2.8-1.6-3.9-2.7a14.7 14.7 0 0 1-2.7-3.4c-.3-.5 0-.8.2-1.1l.9-1 .6-.9c.2-.3.1-.7 0-1Z" />
    </svg>
  );
}

export function DeliveryIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M12 3 4.5 6v5.5c0 4.8 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.7 7.5-9.5V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M12 3c.6 3.2 2.3 4.9 5.5 5.5-3.2.6-4.9 2.3-5.5 5.5-.6-3.2-2.3-4.9-5.5-5.5C9.7 7.9 11.4 6.2 12 3Z" />
      <path d="M19 15c.3 1.7 1.3 2.7 3 3-1.7.3-2.7 1.3-3 3-.3-1.7-1.3-2.7-3-3 1.7-.3 2.7-1.3 3-3Z" />
    </svg>
  );
}

export function LocationIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <path d="M6.6 3.5 9 8l-2 1.6a16.6 16.6 0 0 0 7.4 7.4l1.6-2 4.5 2.4-1.1 3a2 2 0 0 1-2.1 1.3C9.3 20.6 3.4 14.7 2.3 6.7a2 2 0 0 1 1.3-2.1Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...defaults} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}
