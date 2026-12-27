export type BarDatum = {
  label: string;
  /** Short value printed above the bar, e.g. "2.2h". */
  value: string;
  /** Bar height in pixels. */
  height: number;
};

type Props = {
  data: BarDatum[];
  ariaLabel?: string;
  className?: string;
};

/** Simple weekly column chart with value labels and a baseline. */
export default function BarChart({ data, ariaLabel = 'Bar chart', className }: Props) {
  return (
    <div className={['tw-chart', className ?? ''].filter(Boolean).join(' ')}>
      <div className="tw-chart__bars" role="img" aria-label={ariaLabel}>
        {data.map((datum) => (
          <div className="tw-chart__col" key={datum.label}>
            <span className="tw-chart__value">{datum.value}</span>
            <div className="tw-chart__bar" style={{ height: datum.height }} aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="tw-chart__labels" aria-hidden="true">
        {data.map((datum) => (
          <span key={datum.label}>{datum.label}</span>
        ))}
      </div>
    </div>
  );
}
