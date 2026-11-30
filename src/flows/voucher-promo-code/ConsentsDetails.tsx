import { OdsAccordion, OdsButton, OdsCheckbox, OdsLink } from '@ods/components';
import { OrderItem } from './OrderItem';
import { OrderSummaryCard } from './OrderSummaryCard';
import { consents, items, summary } from './data';

/** Consents / TDG: your items, order summary, consents and the place-order action */
export function ConsentsDetails() {
  return (
    <div className="vpc-consents">
      <section className="vpc-stack">
        <h3 className="vpc-text vpc-text--subtitle">{items.title}</h3>
        <OrderItem product={items.product} />
        <OrderSummaryCard rows={summary.total} />
      </section>
      <section className="vpc-stack vpc-stack--loose">
        <div>
          <h3 className="vpc-text vpc-text--subtitle">{consents.title}</h3>
          <p className="vpc-text vpc-text--body-m vpc-text--recessive">{consents.description}</p>
        </div>
        {consents.items.map((item, i) => (
          <div key={i}>
            <OdsCheckbox size="small" label={item.label} />
            <div className="vpc-consents__text">
              <p className="vpc-text vpc-text--body-s vpc-text--recessive">{item.text}</p>
              {item.breakdown && <OdsAccordion size="small" headerText={item.breakdown} headingLevel={4} contentSlot={item.text} />}
            </div>
          </div>
        ))}
        <div>
          <p className="vpc-text vpc-text--body-m-bold">{consents.contract.title}</p>
          <p className="vpc-text vpc-text--body-s vpc-text--recessive">{consents.contract.text}</p>
          <OdsLink type="secondary" label={consents.contract.download} href="#" />
        </div>
      </section>
      <OdsButton variant="primary" size="large" textWrap label={consents.placeOrder} />
    </div>
  );
}
