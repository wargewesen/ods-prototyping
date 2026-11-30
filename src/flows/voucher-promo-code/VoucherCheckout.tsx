import { useState } from 'react';
import { useOdsBreakpoint } from '../shared/useOdsBreakpoint';
import { ApplyCouponSheet } from './ApplyCouponSheet';
import { CheckoutPage } from './CheckoutPage';
import { OrderDetailsSheet } from './OrderDetailsSheet';
import { RemoveCouponDialog } from './RemoveCouponDialog';
import './VoucherCheckout.css';

type Overlay = 'apply' | 'remove' | 'order' | null;

export interface VoucherCheckoutProps {
  /** Applied coupon code (null = none) */
  code?: string | null;
  /** Open sheet/dialog */
  overlay?: Overlay;
  /** Prefilled (invalid) value of the apply sheet – shows the error state */
  draft?: string;
}

/** Flow root: one checkout page whose coupon state drives the sheets and the remove dialog */
export function VoucherCheckout({ code: initialCode = null, overlay: initialOverlay = null, draft }: VoucherCheckoutProps) {
  const breakpoint = useOdsBreakpoint();
  const wide = !['s-mobile', 'm-tablet'].includes(breakpoint);
  const [code, setCode] = useState(initialCode);
  const [overlay, setOverlay] = useState<Overlay>(initialOverlay);
  const [sheetDraft, setSheetDraft] = useState(draft);
  const close = () => { setOverlay(null); setSheetDraft(undefined); };

  return (
    <div className="vpc" data-ods-breakpoint={breakpoint}>
      <CheckoutPage
        wide={wide}
        code={code}
        onApplyCoupon={() => setOverlay('apply')}
        onRemoveCoupon={() => setOverlay('remove')}
        onOrderDetails={() => setOverlay('order')}
      />
      <ApplyCouponSheet
        key={String(overlay === 'apply')}
        open={overlay === 'apply'}
        draft={sheetDraft}
        onClose={close}
        onApplied={(applied) => { setCode(applied); close(); }}
      />
      <RemoveCouponDialog open={overlay === 'remove'} onClose={close} onRemove={() => { setCode(null); close(); }} />
      <OrderDetailsSheet open={overlay === 'order'} code={code} onClose={close} />
    </div>
  );
}
