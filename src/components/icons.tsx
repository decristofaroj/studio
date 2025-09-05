import type { SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      {...props}
    >
      <path d="M5.63 15.63a2 2 0 0 1 0-2.83l5.66-5.66a2 2 0 0 1 2.83 0l5.66 5.66a2 2 0 0 1 0 2.83l0 0a2 2 0 0 1-2.83 0L14 12.83" />
      <path d="M12 21a7.5 7.5 0 0 0 7.5-7.5" />
      <path d="M12 21a7.5 7.5 0 0 1-7.5-7.5" />
    </svg>
  );
}
