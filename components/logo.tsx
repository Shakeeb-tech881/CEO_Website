import { logo } from "./logo-paths";

/** Full iDealz logo. The black parts follow the text colour, so it reverses to white on dark. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 794 314" role="img" aria-label="iDealz" className={className}>
      <path d={logo.bang} fill="currentColor" fillRule="evenodd" />
      <path d={logo.d} fill="var(--blue)" />
      <path d={logo.word} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
