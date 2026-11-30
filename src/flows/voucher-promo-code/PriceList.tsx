import { OdsIconButtonXSmall } from '@ods/components';
import type { PriceRow } from './data';

/** COM Pricing Module rows: main row (Body L bold), optional note and sub rows */
export function PriceList({ rows }: { rows: PriceRow[] }) {
  return (
    <div className="vpc-prices">
      {rows.map((row) => (
        <div key={row.label} className="vpc-prices__group">
          <div className="vpc-prices__row vpc-text vpc-text--body-l">
            <span>{row.label}</span>
            <span className="vpc-prices__price">
              {row.info && <OdsIconButtonXSmall buttonIcon="information" variant="ghost" aria-label={`${row.label} price details`} />}
              {row.price}
            </span>
          </div>
          {row.note && <p className="vpc-prices__note vpc-text vpc-text--micro">{row.note}</p>}
          {row.subrows && (
            <div className="vpc-prices__subrows">
              {row.subrows.map((sub) => (
                <div key={sub.label} className={['vpc-prices__row vpc-text vpc-text--body-m', sub.discount ? 'vpc-text--dominant' : 'vpc-text--recessive'].join(' ')}>
                  <span>{sub.label}</span>
                  <span>{sub.price}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
