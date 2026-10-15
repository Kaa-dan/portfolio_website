export function Chip({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-foreground">
      {children}
    </li>
  );
}
