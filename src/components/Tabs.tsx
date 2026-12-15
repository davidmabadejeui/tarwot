export type TabItem = {
  id: string;
  label: string;
  count?: number;
};

type Props = {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
  className?: string;
};

/** Pill tab bar used to switch views inside a screen. */
export default function Tabs({ items, value, onChange, ariaLabel = 'Views', className }: Props) {
  return (
    <div
      className={['tw-tabs', className ?? ''].filter(Boolean).join(' ')}
      role="tablist"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={['tw-tabs__tab', selected ? 'is-active' : ''].filter(Boolean).join(' ')}
            onClick={() => onChange(item.id)}
          >
            {item.label}
            {item.count !== undefined ? <span className="tw-tabs__count">{item.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
