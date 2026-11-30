import type { ReactNode } from 'react';
import { OdsContainerCard, OdsDivider, OdsSupportMessage } from '@ods/components';
import shop from './assets/shop.svg';
import { order, page, type PriceRow } from './data';

/** Label/price list with optional note and indented sub rows */
export function PriceRows({ rows }: { rows: PriceRow[] }) {
  return (
    <dl className="checkout-prices">
      {rows.map((r) => (
        <div key={r.label} className="checkout-prices__group">
          <div className="checkout-prices__row"><dt>{r.label}</dt><dd>{r.value}</dd></div>
          {r.note && <p className="checkout-prices__note">{r.note}</p>}
          {r.sub?.map((s) => <div key={s.label} className="checkout-prices__row checkout-prices__row--sub"><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
        </div>
      ))}
    </dl>
  );
}

/** Grey summary card (Your order / Your total) built on ODS Container Card */
export function OrderSummary({ title, rows, action }: { title: string; rows: PriceRow[]; action?: ReactNode }) {
  return (
    <OdsContainerCard showActionSlot={!!action} actionSlot={action} className="checkout-summary">
      <div className="checkout-summary__body">
        <h3 className="checkout-summary__title"><img src={shop} alt="" width={32} height={32} />{title}</h3>
        <PriceRows rows={rows} />
      </div>
    </OdsContainerCard>
  );
}

/** Label/value data card with an informative support message (Personal data, Payment) */
export function DataCard({ rows, note }: { rows: { label: string; value: string }[]; note: string }) {
  return (
    <OdsContainerCard showActionSlot={false}>
      <dl className="checkout-data">
        {rows.map((r) => <div key={r.label} className="checkout-data__row"><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
      </dl>
      <OdsSupportMessage helperText={note} className="checkout-data__note" />
    </OdsContainerCard>
  );
}

/** Tariff, activation address and product list; `details` uses the sheet's grouped price rows */
export function OrderItems({ details = false }: { details?: boolean }) {
  return (
    <div className="checkout-items">
      <div className="checkout-items__top">
        <p className="checkout-items__tariff">{order.tariff}</p>
        <p className="checkout-items__address"><span>{order.addressLabel}</span>{order.address}</p>
      </div>
      {order.products.map((p, i) => (
        <div key={p.name} className="checkout-items__product-group">
          {i > 0 && <OdsDivider />}
          <div className="checkout-items__product">
            <img className="checkout-items__thumb" src={p.image} alt="" />
            <div className="checkout-items__texts">
              <div>
                <h4 className="checkout-items__name">{p.name}</h4>
                <p className="checkout-items__loyalty">{p.loyalty}</p>
              </div>
              <PriceRows rows={details ? p.detailRows : p.rows} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export const Vat = () => <p className="checkout-vat">{page.vat}</p>;
