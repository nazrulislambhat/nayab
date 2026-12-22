type WordmarkProps = {
  className?: string;
};

export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span className={`font-sans font-normal uppercase tracking-[0.14em] ${className}`}>
      Nayab<span className="font-light opacity-60"> Spaces</span>
    </span>
  );
}
