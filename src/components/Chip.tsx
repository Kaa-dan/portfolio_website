export function Chip({ children }: { children: string }) {
  return <li className="rounded-md border border-border bg-surface px-2.5 py-0.5 text-sm text-muted">{children}</li>;
}
