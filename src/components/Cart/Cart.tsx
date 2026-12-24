import { useEffect, useRef, useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../store/hooks';

import { addToCart, removePlot } from '../../store/cartSlice';
import type { CartStatus } from './types';

import styles from './Cart.module.scss';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cart = ({ isOpen, onClose }: CartProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<CartStatus>('cart');

  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  const cartItems = items.filter(({ status }) => status === 'cart');
  const reservedItems = items.filter(({ status }) => status === 'reserved');

  const visibleItems = activeTab === 'cart' ? cartItems : reservedItems;

  const totalPrice = cartItems.reduce((total, { plot }) => total + plot.price, 0);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id="cart-drawer"
      className={styles.drawer}
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <h2 id="cart-title" className={styles.title}>
            Cart
          </h2>

          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close cart"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className={styles.tabs}>
          <button
            type="button"
            aria-pressed={activeTab === 'cart'}
            className={`${styles.tab} ${activeTab === 'cart' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('cart')}
          >
            Cart ({cartItems.length})
          </button>

          <button
            type="button"
            aria-pressed={activeTab === 'reserved'}
            className={`${styles.tab} ${activeTab === 'reserved' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('reserved')}
          >
            Reservations ({reservedItems.length})
          </button>
        </div>

        <div className={styles.items}>
          {visibleItems.length === 0 ? (
            <p className={styles.empty}>
              {activeTab === 'cart' ? 'Your cart is empty' : 'You have no reservations'}
            </p>
          ) : (
            visibleItems.map(({ plot }) => (
              <article key={plot.id} className={styles.item}>
                <img src={plot.image} alt={plot.name} className={styles.image} />

                <div className={styles.info}>
                  <h3 className={styles.name}>{plot.name}</h3>

                  <span className={styles.country}>{plot.country}</span>

                  <span>Size: {plot.size}qm</span>

                  <strong>€{plot.price.toFixed(1).replace('.', ',')}</strong>

                  <div className={styles.actions}>
                    {activeTab === 'reserved' && (
                      <button
                        type="button"
                        className={styles.investButton}
                        onClick={() => dispatch(addToCart(plot))}
                      >
                        Invest
                      </button>
                    )}

                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => dispatch(removePlot(plot.id))}
                    >
                      {activeTab === 'reserved' ? 'Cancel reservation' : 'Remove'}
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {activeTab === 'cart' && (
          <div className={styles.footer}>
            <span>Total</span>

            <strong>€{totalPrice.toFixed(1).replace('.', ',')}</strong>
          </div>
        )}
      </div>
    </dialog>
  );
};
