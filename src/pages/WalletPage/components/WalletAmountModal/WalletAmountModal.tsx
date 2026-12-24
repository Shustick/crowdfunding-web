import { useEffect, useRef, useState } from 'react';

import { formatCurrency } from '../../utils';

import styles from './WalletAmountModal.module.scss';

interface WalletAmountModalProps {
  type: 'topup' | 'withdrawal';
  balanceInCents: number;
  onClose: () => void;
  onConfirm: (amountInCents: number) => void;
}

export const WalletAmountModal = ({
  type,
  balanceInCents,
  onClose,
  onConfirm,
}: WalletAmountModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const isWithdrawal = type === 'withdrawal';

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  const handleSubmit = () => {
    const amountInCents = Math.round(Number(amount) * 100);

    if (!Number.isSafeInteger(amountInCents) || amountInCents <= 0) {
      setError('Please enter a valid amount.');

      return;
    }

    if (isWithdrawal && amountInCents > balanceInCents) {
      setError('Insufficient funds.');

      return;
    }

    if (!isWithdrawal && !Number.isSafeInteger(balanceInCents + amountInCents)) {
      setError('The amount is too large.');

      return;
    }

    onConfirm(amountInCents);
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="wallet-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();

          handleSubmit();
        }}
      >
        <h2 id="wallet-modal-title" className={styles.title}>
          {isWithdrawal ? 'Withdraw funds' : 'Add funds'}
        </h2>

        {isWithdrawal && (
          <p className={styles.balance}>Available balance: {formatCurrency(balanceInCents)}</p>
        )}

        <label className={styles.field}>
          Amount (€)
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={amount}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'wallet-amount-error' : undefined}
            className={styles.input}
            onChange={(event) => {
              setAmount(event.target.value);
              setError('');
            }}
          />
        </label>

        {error && (
          <p id="wallet-amount-error" className={styles.error} role="alert">
            {error}
          </p>
        )}

        <div className={styles.actions}>
          <button type="button" className={styles.cancelButton} onClick={onClose}>
            Cancel
          </button>

          <button type="submit" className={styles.confirmButton}>
            Confirm
          </button>
        </div>
      </form>
    </dialog>
  );
};
