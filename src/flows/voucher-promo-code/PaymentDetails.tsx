import { OdsContainerCard, OdsInlineNotification } from '@ods/components';
import { payment } from './data';

/** Content/Payment/Standalone: payment data card + ODS Inline Notification (Informative) */
export function PaymentDetails({ applied }: { applied: boolean }) {
  return (
    <div className="vpc-stack">
      <OdsContainerCard showActionSlot={false}>
        <dl className="vpc-info-list">
          {payment.rows(applied).map((row) => (
            <div key={row.label} className="vpc-info-list__row">
              <dt className="vpc-text vpc-text--body-m vpc-text--recessive">{row.label}</dt>
              <dd className="vpc-text vpc-text--body-m-bold">{row.value}</dd>
            </div>
          ))}
        </dl>
      </OdsContainerCard>
      <OdsInlineNotification mode="informative" showTitle={false} showLinks={false} showCloseButton={false} text={payment.notice} />
    </div>
  );
}
