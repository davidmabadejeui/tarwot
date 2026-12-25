import { Tabs as ShadcnTabs, TabsList, TabsTrigger } from './ui/tabs';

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

/** Pill tab bar used to switch views inside a screen (shadcn/ui Radix tabs). */
export default function Tabs({ items, value, onChange, ariaLabel = 'Views', className }: Props) {
  return (
    <ShadcnTabs value={value} onValueChange={onChange}>
      <TabsList aria-label={ariaLabel} className={className}>
        {items.map((item) => {
          const selected = item.id === value;
          return (
            <TabsTrigger
              key={item.id}
              value={item.id}
              className={['tw-tabs__tab', selected ? 'is-active' : ''].filter(Boolean).join(' ')}
            >
              {item.label}
              {item.count !== undefined ? <span className="tw-tabs__count">{item.count}</span> : null}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </ShadcnTabs>
  );
}
