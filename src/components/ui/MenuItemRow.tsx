import type { MenuItem } from "@/lib/menu-data";

export default function MenuItemRow({ name, description, price }: MenuItem) {
  return (
    <div className="border-b border-border py-4 group">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-sans text-[1.05rem] text-foreground/90 group-hover:text-foreground transition-colors">
          {name}
        </h4>
        <span className="shrink-0 text-sm font-semibold text-accent">{price}</span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>
    </div>
  );
}
