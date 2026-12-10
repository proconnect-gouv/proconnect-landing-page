// Chips only display text written by the team, which is trusted
function Chip({ text: safeText, ...props }: { text: string; class?: string }) {
  return <p class={`chip ${props.class || ""}`}>{safeText}</p>;
}

export { Chip };
