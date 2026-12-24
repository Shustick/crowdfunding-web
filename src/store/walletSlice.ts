import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type TransactionType = 'topup' | 'withdrawal' | 'purchase';

export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  amountInCents: number;
  date: string;
  status: 'completed';
}

interface WalletState {
  balanceInCents: number;
  transactions: Transaction[];
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    type: 'topup',
    description: 'Wallet deposit',
    amountInCents: 50000,
    date: '2026-12-23T12:00:00Z',
    status: 'completed',
  },
  {
    id: '2',
    type: 'purchase',
    description: 'Vegetable field S in Münster',
    amountInCents: -10000,
    date: '2026-12-22T12:00:00Z',
    status: 'completed',
  },
  {
    id: '3',
    type: 'purchase',
    description: 'Vegetable field L in Münster',
    amountInCents: -19000,
    date: '2026-12-21T12:00:00Z',
    status: 'completed',
  },
  {
    id: '4',
    type: 'withdrawal',
    description: 'Wallet withdrawal',
    amountInCents: -10000,
    date: '2026-12-20T12:00:00Z',
    status: 'completed',
  },
  {
    id: '5',
    type: 'topup',
    description: 'Wallet deposit',
    amountInCents: 114000,
    date: '2026-12-19T12:00:00Z',
    status: 'completed',
  },
];

const initialState: WalletState = {
  balanceInCents: INITIAL_TRANSACTIONS.reduce(
    (balance, transaction) => balance + transaction.amountInCents,
    0,
  ),
  transactions: INITIAL_TRANSACTIONS,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    applyTransaction: {
      reducer(state, action: PayloadAction<Transaction>) {
        const transaction = action.payload;

        if (!Number.isSafeInteger(transaction.amountInCents)) {
          return;
        }

        const isValidAmount =
          transaction.type === 'topup'
            ? transaction.amountInCents > 0
            : transaction.amountInCents < 0;

        const nextBalance = state.balanceInCents + transaction.amountInCents;

        if (!isValidAmount || !Number.isSafeInteger(nextBalance) || nextBalance < 0) {
          return;
        }

        state.balanceInCents = nextBalance;
        state.transactions.unshift(transaction);
      },

      prepare(type: TransactionType, amountInCents: number, description: string) {
        return {
          payload: {
            id: nanoid(),
            type,
            description,
            amountInCents: type === 'topup' ? amountInCents : -amountInCents,
            date: new Date().toISOString(),
            status: 'completed' as const,
          },
        };
      },
    },
  },
});

export const { applyTransaction } = walletSlice.actions;

export const walletReducer = walletSlice.reducer;
