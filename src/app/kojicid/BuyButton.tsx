import Link from 'next/link';
import AmazonButton from '@/components/AmazonButton';
import type { KojicidProduct } from './data';
import styles from './kojicid.module.css';

interface Props {
  product: KojicidProduct;
  placement: string;
}

/** Amazon button when a listing exists, contact link when it does not. */
export default function BuyButton({ product, placement }: Props) {
  return (
    <div className={styles.actions}>
      {product.price !== undefined && (
        <span className={styles.price}>₹{product.price}</span>
      )}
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
        <Link href="/contact" className={styles.ask}>
          Ask where to buy
          <span className="sr-only">: {product.name}</span>
        </Link>
      )}
      {product.detailsHref && (
        <Link href={product.detailsHref} className={styles.details}>
          See {product.shortName} details
        </Link>
      )}
    </div>
  );
}
