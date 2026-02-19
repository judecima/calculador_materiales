export function Logo() {
  return (
    <div className="flex items-center gap-2" aria-label="CieloCalc Pro Logo">
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      >
        <path d="m21.49 12-8.52-8.52a.5.5 0 0 0-.71 0L3.71 12.03a.5.5 0 0 0 0 .71l8.52 8.52a.5.5 0 0 0 .71 0l8.55-8.55a.5.5 0 0 0 0-.71Z" />
        <path d="M12 22V2" />
      </svg>
      <span className="text-xl font-bold font-headline tracking-tight">
        <span className="text-foreground">CieloCalc</span>
        <span className="text-primary">Pro</span>
      </span>
    </div>
  );
}
