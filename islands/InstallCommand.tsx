import { useEffect, useState } from "react";

const METHODS = [
  {
    id: "unix",
    label: "macOS / Linux",
    prompt: "$",
    command: "curl -fsSL https://kunji.iamsuraj.me/install.sh | sh",
  },
  {
    id: "windows",
    label: "Windows (PowerShell)",
    prompt: "PS>",
    command: "irm https://kunji.iamsuraj.me/install.ps1 | iex",
  },
] as const;

export const client = "load";

export default function InstallCommand() {
  const [active, setActive] = useState<(typeof METHODS)[number]["id"]>("unix");
  const [copied, setCopied] = useState(false);
  const method = METHODS.find((m) => m.id === active) ?? METHODS[0];

  // Default to the PowerShell command for Windows visitors.
  useEffect(() => {
    if (/windows/i.test(navigator.userAgent)) setActive("windows");
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(method.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — nothing to do */
    }
  };

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-blume border border-border bg-background text-left shadow-sm">
      <div className="flex items-center gap-1 border-b border-border px-2 py-1.5" role="tablist" aria-label="Install method">
        {METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === active}
            onClick={() => setActive(m.id)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              m.id === active
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-foreground sm:text-sm">
          <span className="select-none text-muted-foreground">{method.prompt} </span>
          {method.command}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy command"}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="14" height="14" x="8" y="8" rx="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
