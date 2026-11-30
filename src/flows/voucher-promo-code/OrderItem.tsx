import { PriceList } from './PriceList';
import { items, type PriceRow } from './data';

interface OrderItemProps {
  product: { name: string; description: string | string[]; rows: PriceRow[]; image?: string; imageAlt?: string };
}

/** COM Full Order Overview: add-on label, activation address and the product pricing */
export function OrderItem({ product }: OrderItemProps) {
  const description = ([] as string[]).concat(product.description);
  return (
    <div className="vpc-item">
      <div className="vpc-item__top">
        <p className="vpc-item__label vpc-text vpc-text--body-m-bold">{items.addOn}</p>
        <p className="vpc-item__address">
          <span className="vpc-text vpc-text--body-s vpc-text--recessive">{items.addressLabel}</span>
          <span className="vpc-text vpc-text--body-m-bold">{items.address}</span>
        </p>
      </div>
      <div className="vpc-item__product">
        {product.image && <img className="vpc-item__thumb" src={product.image} alt={product.imageAlt ?? ''} />}
        <div className="vpc-item__texts">
          <div>
            <p className="vpc-text vpc-text--subtitle">{product.name}</p>
            <p className="vpc-text vpc-text--body-m vpc-text--recessive">
              {description.map((line) => <span key={line} className="vpc-item__line">{line}</span>)}
            </p>
          </div>
          <PriceList rows={product.rows} />
        </div>
      </div>
    </div>
  );
}
