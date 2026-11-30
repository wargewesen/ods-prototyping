import { OdsButton, OdsLogo } from '@ods/components';
import securityIcon from './assets/security.svg';
import { header } from './data';

/** COM Global Header - Checkout: logo, secure message and (S) the "Your order" button */
export function CheckoutHeader({ onYourOrder }: { onYourOrder?: () => void }) {
  return (
    <header className="vpc-header">
      <div className="vpc-header__logo" data-ods-scheme="magenta">
        <OdsLogo type="secondary" label={header.logo} href="#" />
      </div>
      <div className="vpc-header__menu">
        <p className="vpc-secure vpc-text vpc-text--body-s-bold">
          <img src={securityIcon} alt="" width={16} height={16} />
          {header.secure}
        </p>
        {onYourOrder && <OdsButton variant="outline" size="small" leftIcon buttonIcon="shopping-cart" label={header.yourOrder} onClick={onYourOrder} />}
      </div>
    </header>
  );
}
