type WordmarkProps = {
  className?: string;
  accentClassName?: string;
};

export function Wordmark({ className = "", accentClassName = "text-brass-dark" }: WordmarkProps) {
  return (
    <span className={`font-sans font-extrabold uppercase tracking-[-0.03em] ${className}`}>
      Nayab
      <span className={`ml-1 font-display font-semibold normal-case italic tracking-normal ${accentClassName}`}>
        spaces
      </span>
    </span>
  );
}
