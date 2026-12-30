import Link from 'next/link';
import AmazonButton from '@/components/AmazonButton';
import type { Wash } from './data';
import styles from './face-wash.module.css';

export default function BuyButton({
  product,
  placement,
  details = true,
}: {
  product: Wash;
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
          {product.detailsLabel}
        </Link>
      )}
    </div>
  );
}
