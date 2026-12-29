import Link from 'next/link';
import AmazonButton from '@/components/AmazonButton';
import type { HairProduct } from './data';
import styles from './hairoshine.module.css';

export default function BuyButton({
  product,
  placement,
  details = true,
}: {
  product: HairProduct;
  placement: string;
  details?: boolean;
}) {
  return (
    <div className={styles.actions}>
      {product.price !== undefined && <span className={styles.price}>₹{product.price}</span>}
      {product.amazonUrl ? (
        <AmazonButton
          href={product.amazonUrl}
          productName={product.name}
          placement={placement}
          className={styles.buy}
        >
          Buy on Amazon
          <span className="sr-only">: {product.name}</span>
        </AmazonButton>
      ) : (
        <Link href="/contact" className={styles.order}>
          Contact us to order
          <span className="sr-only">: {product.name}</span>
        </Link>
      )}
      {details && product.detailsHref && (
        <Link href={product.detailsHref} className={styles.textLink}>
          See full details
        </Link>
      )}
    </div>
  );
}
