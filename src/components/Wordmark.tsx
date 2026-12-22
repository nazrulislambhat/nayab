type WordmarkProps = {
  className?: string;
  accentClassName?: string;
};

export function Wordmark({ className = "", accentClassName = "" }: WordmarkProps) {
  return (
    <span className={`font-display font-medium tracking-[0.18em] ${className}`}>
      NAYAB
      <span className={`font-normal italic tracking-[0.04em] ${accentClassName}`}> spaces</span>
    </span>
  );
}
