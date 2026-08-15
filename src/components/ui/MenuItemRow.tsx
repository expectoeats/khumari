import type { MenuItem } from "@/lib/menu-data";

export default function MenuItemRow({ name, description, price }: MenuItem) {
  return (
    <div className="py-5">
      <div className="flex items-baseline gap-4">
        <h4 className="menu-item-title shrink-0">{name}</h4>
        <div className="menu-item-dots flex-1 -mb-[0.25em]" />
        <span className="menu-item-price shrink-0">{price}</span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}
