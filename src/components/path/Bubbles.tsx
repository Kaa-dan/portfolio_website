import type { CSSProperties, ReactNode } from "react";

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

/** One of my messages: a "typing…" indicator, then the bubble. */
export function Them({ d = 0, children, wide }: { d?: number; children: ReactNode; wide?: boolean }) {
  return (
    <>
      <div aria-hidden="true" className="typing w-fit rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-3" style={delay(d)}>
        <span className="mx-0.5 inline-block size-1.5 rounded-full bg-muted" />
        <span className="mx-0.5 inline-block size-1.5 rounded-full bg-muted" />
        <span className="mx-0.5 inline-block size-1.5 rounded-full bg-muted" />
      </div>
      <div
        className={`msg w-fit rounded-2xl rounded-bl-md border border-border bg-surface px-5 py-3.5 text-[1.05rem] leading-relaxed text-pretty shadow-[0_1px_0_var(--border)] ${wide ? "max-w-full" : "max-w-[34rem]"}`}
        style={delay(d)}
      >
        {children}
      </div>
    </>
  );
}

/** The visitor's message. */
export function Me({ children }: { children: ReactNode }) {
  return (
    <div className="msg msg-me ml-auto w-fit max-w-[30rem] rounded-2xl rounded-br-md bg-accent px-5 py-3.5 text-[1.05rem] text-on-accent">
      {children}
    </div>
  );
}

export function After({ d = 0, children, className = "" }: { d?: number; children: ReactNode; className?: string }) {
  return (
    <div className={`after-chat ${className}`} style={delay(d)}>
      {children}
    </div>
  );
}
