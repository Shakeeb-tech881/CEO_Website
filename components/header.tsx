"use client";

import { usePathname } from "next/navigation";
import { nav, site } from "@/content/site";
import { Glass } from "./glass";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
}

// Plain links are deliberate: full page loads let the browser run its own
// cross-page view transitions (see @view-transition in globals.css).
export function Header() {
  const path = usePathname();
  const links = nav.map((item) => (
    <a
      key={item.href}
      href={item.href}
      aria-current={path === item.href ? "page" : undefined}
      className="flex min-h-11 items-center rounded-full px-3.5 font-medium hover:text-[#e3ab78] aria-[current=page]:text-[#e3ab78]"
    >
      {item.label}
    </a>
  ));

  return (
    <header className="fixed inset-x-0 top-4 z-50 text-white" style={{ viewTransitionName: "header" }}>
      <div className="wrap">
        <Glass className="flex items-center justify-between rounded-full py-1.5 pr-2 pl-6">
          <a href="/" className="flex min-h-11 items-center text-xl font-bold whitespace-nowrap">{site.shortName}</a>
          <div className="flex items-center">
            <nav aria-label="Main" className="hidden text-base lg:flex">{links}</nav>
            <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" className="grid size-11 cursor-pointer place-items-center rounded-full hover:text-[#e3ab78]">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" /></svg>
            </button>
            <button type="button" popoverTarget="menu" className="min-h-11 cursor-pointer rounded-full px-4 text-base font-semibold lg:hidden">Menu</button>
          </div>
        </Glass>
        <div id="menu" popover="auto" className="menu night fixed rounded-2xl p-4 text-xl shadow-2xl">
          <nav aria-label="Mobile">{links}</nav>
        </div>
      </div>
    </header>
  );
}
