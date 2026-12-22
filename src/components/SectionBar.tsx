type SectionBarProps = {
  active: "services" | "work";
};

const items = [
  { id: "services", label: "Services", href: "#services" },
  { id: "work", label: "Projects", href: "#work" },
] as const;

/**
 * Sticky bar under the header. The current section's label is solid, the other is outlined and links to it.
 */
export function SectionBar({ active }: SectionBarProps) {
  return (
    <nav
      aria-label="Sections"
      className="gutter sticky top-[var(--header-h)] z-20 flex h-[var(--bar-h)] items-center justify-between bg-page"
    >
      {items.map((item) =>
        item.id === active ? (
          <span key={item.id} className="label-xl" aria-current="location">
            {item.label}
          </span>
        ) : (
          <a key={item.id} href={item.href} className="label-xl text-outline">
            {item.label}
          </a>
        ),
      )}
    </nav>
  );
}
