import type { ReactNode } from 'react';
import { OdsContainerCard } from '@ods/components';
import shopIcon from './assets/shop.svg';
import { PriceList } from './PriceList';
import { summary, type PriceRow } from './data';

interface OrderSummaryCardProps {
  rows: PriceRow[];
  /** Card action (e.g. the "Order Details" button) */
  action?: ReactNode;
  /** Content below the VAT note (e.g. benefits) */
  children?: ReactNode;
  className?: string;
}

/** COM Order Summary: card with title + prices, VAT note below */
export function OrderSummaryCard({ rows, action, children, className }: OrderSummaryCardProps) {
  return (
    <div className={['vpc-summary', className].filter(Boolean).join(' ')}>
      <OdsContainerCard showActionSlot={!!action} actionSlot={<div className="vpc-summary__action">{action}</div>}>
        <div className="vpc-summary__body">
          <h3 className="vpc-summary__title vpc-text vpc-text--title-s">
            <img src={shopIcon} alt="" width={32} height={32} />
            {summary.title}
          </h3>
          <PriceList rows={rows} />
        </div>
      </OdsContainerCard>
      <p className="vpc-summary__vat vpc-text vpc-text--micro">{summary.vat}</p>
      {children}
    </div>
  );
}
