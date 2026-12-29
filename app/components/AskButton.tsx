"use client";
export default function AskButton({
  prompt,
  children,
  className,
}: {
  prompt?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("ask-assistant", { detail: prompt }),
        )
      }
    >
      {children}
    </button>
  );
}
