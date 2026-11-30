import { OdsButton } from '@ods/components';
import { coupon } from './data';

interface CouponTicketProps {
  code: string;
  /** Shows the delete button */
  onRemove?: () => void;
}

/** COM Coupon (1:15630): ticket in the hummingbird secondary scheme, optional remove (ODS Button Ghost/Small/Icon Only) */
export function CouponTicket({ code, onRemove }: CouponTicketProps) {
  return (
    <div className="vpc-coupon" data-ods-restricted="unrestricted" data-ods-scheme="secondary" data-ods-secondary="hummingbird" role="status">
      <div className="vpc-coupon__texts">
        <p className="vpc-text vpc-text--body-l">{coupon.saved}</p>
        <p className="vpc-text vpc-text--body-m vpc-text--recessive">{coupon.applied(code)}</p>
      </div>
      {onRemove && <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="delete" label={coupon.removeLabel} onClick={onRemove} />}
    </div>
  );
}
