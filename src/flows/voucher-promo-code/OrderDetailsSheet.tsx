import { OdsSheet } from '@ods/components';
import { CouponTicket } from './CouponTicket';
import { OrderItem } from './OrderItem';
import { OrderSummaryCard } from './OrderSummaryCard';
import { orderDetails, summary } from './data';

interface OrderDetailsSheetProps {
  open: boolean;
  code: string | null;
  onClose: () => void;
}

/** Figma: ODS Sheet "Order details" (1:26966) over ODS Dim (1:26965) */
export function OrderDetailsSheet({ open, code, onClose }: OrderDetailsSheetProps) {
  const applied = code !== null;
  return (
    <OdsSheet
      open={open}
      onOpenChange={(next) => { if (!next) onClose(); }}
      headerText={orderDetails.title}
      showActionSlot={false}
      stickyButtons={false}
      contentSlot={(
        <div className="vpc-sheet-body vpc-order-details">
          <OrderItem product={{ ...orderDetails.product, rows: orderDetails.product.rows(applied) }} />
          <OrderSummaryCard rows={summary.aside(applied)}>
            {applied && (
              <section className="vpc-benefits">
                <h3 className="vpc-text vpc-text--body-l vpc-benefits__title">{orderDetails.benefits}</h3>
                <CouponTicket code={code} />
              </section>
            )}
          </OrderSummaryCard>
        </div>
      )}
    />
  );
}
