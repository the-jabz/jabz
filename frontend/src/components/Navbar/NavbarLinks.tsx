import React from "react";
import { Link } from "react-scroll";

export const navLinks = [
  { to: "download", label: "Download", offset: 0 },
  //{ to: "about", label: "About", offset: -200 },
  //{ to: "support", label: "Support", offset: -50 },
  //{ to: "platforms", label: "Platforms", offset: -100 },
  //{ to: "pricing", label: "Pricing", offset: -50 },
] as const;

/**
 * create links found in leftside of navbar when expanded
 */
export function NavbarLinks() {
  return (
    <div className="flex items-center">
      <a href="/" className="no-underline">
        <h1 className="text-3xl font-bold mr-4 lg:text-4xl cursor-pointer text-[#70a288]">
          JABZ
        </h1>
      </a>
      <ul className="hidden md:flex cursor-pointer text-[#70a288]">
        {navLinks.map(({ to, label, offset }) => (
          <li key={to} className="px-3">
            <Link
              to={to}
              href={`#${to}`}
              smooth
              offset={offset}
              duration={500}
              title={label}
              aria-label={label}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}