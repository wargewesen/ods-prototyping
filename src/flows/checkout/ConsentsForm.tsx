import { OdsAccordion, OdsButton, OdsCheckbox, OdsLink, type OdsCheckboxSelected } from '@ods/components';
import { consents } from './data';

export type Checked = Record<string, boolean>;

interface Props {
  checked: Checked;
  onCheckedChange: (next: Checked) => void;
  showErrors: boolean;
  placing: boolean;
  onPlaceOrder: () => void;
}

const Description = () => (
  <p className="checkout-consent__text">
    {consents.description} <a href="#">{consents.link}</a> {consents.and} <a href="#">{consents.link}.</a>
  </p>
);

const groupState = (ids: string[], checked: Checked): OdsCheckboxSelected => {
  const n = ids.filter((id) => checked[id]).length;
  return n === 0 ? 'unselected' : n === ids.length ? 'selected' : 'indeterminate';
};

export function ConsentsForm({ checked, onCheckedChange, showErrors, placing, onPlaceOrder }: Props) {
  const set = (ids: string[], value: boolean) => onCheckedChange({ ...checked, ...Object.fromEntries(ids.map((id) => [id, value])) });
  return (
    <>
      <section className="checkout-consents">
        <div className="checkout-consents__head">
          <h3 className="checkout-section-title">{consents.title}</h3>
          <p className="checkout-consents__hint">{consents.hint}</p>
        </div>
        {consents.items.map((c) => {
          const ids = c.breakdown?.map((b) => b.id) ?? [c.id];
          const error = showErrors && c.required && !checked[c.id];
          return (
            <div key={c.id} className="checkout-consent">
              <OdsCheckbox
                id={c.id} size="small" label={c.label} required={c.required}
                mode={error ? 'error' : 'standard'} message={consents.requiredError}
                selected={groupState(ids, checked)} onSelectedChange={(v) => set(ids, v === 'selected')}
              />
              <div className="checkout-consent__nested">
                <Description />
                {c.breakdown && (
                  <OdsAccordion size="small" headerText={consents.breakdownTitle} headingLevel={4}>
                    <div className="checkout-consent__breakdown">
                      {c.breakdown.map((b) => (
                        <div key={b.id} className="checkout-consent">
                          <OdsCheckbox size="small" label={b.label} selected={checked[b.id] ? 'selected' : 'unselected'} onSelectedChange={(v) => set([b.id], v === 'selected')} />
                          <div className="checkout-consent__nested"><Description /></div>
                        </div>
                      ))}
                    </div>
                  </OdsAccordion>
                )}
              </div>
            </div>
          );
        })}
      </section>
      <section className="checkout-contract">
        <h4 className="checkout-contract__title">{consents.contractTitle}</h4>
        <p className="checkout-consent__text">{consents.contractText}</p>
        <OdsLink type="secondary" label={consents.download} href="#" />
      </section>
      <OdsButton label={consents.placeOrder} textWrap loading={placing} onClick={onPlaceOrder} />
    </>
  );
}
