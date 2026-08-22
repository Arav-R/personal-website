import type { CompactItem } from "@/data/site";

type CompactEntryProps = {
  item: CompactItem;
};

export function CompactEntry({ item }: CompactEntryProps) {
  return (
    <article className="compact-entry">
      <div className="compact-heading">
        <h3>{item.title}</h3>
        <p className="entry-meta">{item.dates}</p>
      </div>
      <p>
        <strong>{item.role}.</strong> {item.description}
      </p>
    </article>
  );
}
