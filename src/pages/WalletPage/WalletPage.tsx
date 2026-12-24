import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { CartIcon } from '../../assets/icons';
import { SortSelect } from '../../components/SortSelect/SortSelect';
import { WalletAmountModal } from './components/WalletAmountModal/WalletAmountModal';

import { applyTransaction } from '../../store/walletSlice';
import type { TransactionType } from '../../store/walletSlice';
import type { AppDispatch, RootState } from '../../store/store';

import { formatCurrency, formatDate } from './utils';

import styles from './WalletPage.module.scss';

type TransactionFilter = 'all' | TransactionType;
type ModalType = 'topup' | 'withdrawal' | null;

const FILTER_OPTIONS = [
  { value: 'all', label: 'All transactions' },
  { value: 'topup', label: 'Top-ups' },
  { value: 'purchase', label: 'Purchases' },
  { value: 'withdrawal', label: 'Withdrawals' },
] as const;

const TRANSACTION_LABELS: Record<TransactionType, string> = {
  topup: 'Balance top-up',
  withdrawal: 'Withdrawal',
  purchase: 'Plot purchase',
};

export const WalletPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { balanceInCents, transactions } = useSelector((state: RootState) => state.wallet);

  const [filter, setFilter] = useState<TransactionFilter>('all');
  const [modalType, setModalType] = useState<ModalType>(null);

  const filteredTransactions =
    filter === 'all'
      ? transactions
      : transactions.filter((transaction) => transaction.type === filter);

  const handleConfirm = (amountInCents: number) => {
    if (modalType === null) {
      return;
    }

    const description = modalType === 'topup' ? 'Wallet deposit' : 'Wallet withdrawal';

    dispatch(applyTransaction(modalType, amountInCents, description));

    setFilter('all');
    setModalType(null);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Wallet</h1>

      <section className={styles.overview} aria-label="Wallet balance">
        <div className={styles.balance}>
          <span className={styles.balanceLabel}>Available balance</span>

          <span className={styles.balanceValue} aria-live="polite">
            {formatCurrency(balanceInCents)}
          </span>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.withdrawButton}
            onClick={() => setModalType('withdrawal')}
          >
            <span className={styles.actionIcon} aria-hidden="true">
              ↗
            </span>
            Withdraw
          </button>

          <button
            type="button"
            className={styles.addFundsButton}
            onClick={() => setModalType('topup')}
          >
            <span className={styles.actionIcon} aria-hidden="true">
              +
            </span>
            Add funds
          </button>
        </div>
      </section>

      <section className={styles.history}>
        <div className={styles.toolbar}>
          <h2 className={styles.historyTitle}>Transaction history</h2>

          <SortSelect
            label="Filter by"
            value={filter}
            options={FILTER_OPTIONS}
            onChange={setFilter}
          />
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Transaction</th>
                <th scope="col">Date</th>
                <th scope="col">Amount</th>
                <th scope="col">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={4} className={styles.empty}>
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((transaction) => {
                  const isPositive = transaction.amountInCents > 0;

                  return (
                    <tr key={transaction.id}>
                      <td>
                        <div className={styles.transaction}>
                          <span className={styles.transactionIcon} aria-hidden="true">
                            {transaction.type === 'purchase' ? (
                              <CartIcon />
                            ) : transaction.type === 'topup' ? (
                              '↙'
                            ) : (
                              '↗'
                            )}
                          </span>

                          <div className={styles.transactionInfo}>
                            <span className={styles.transactionName}>
                              {TRANSACTION_LABELS[transaction.type]}
                            </span>

                            <span className={styles.description}>{transaction.description}</span>
                          </div>
                        </div>
                      </td>

                      <td className={styles.date}>{formatDate(transaction.date)}</td>

                      <td className={`${styles.amount} ${isPositive ? styles.positive : ''}`}>
                        {isPositive ? '+' : '−'}{' '}
                        {formatCurrency(Math.abs(transaction.amountInCents))}
                      </td>

                      <td className={styles.status}>Completed</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {modalType !== null && (
        <WalletAmountModal
          type={modalType}
          balanceInCents={balanceInCents}
          onClose={() => setModalType(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
};
