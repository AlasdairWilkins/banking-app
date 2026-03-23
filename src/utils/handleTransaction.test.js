import {expect, test, describe, vi, afterEach} from 'vitest';

import {handleTransaction} from './handleTransaction.ts';
import { insertDb, selectDb, updateDb } from '../db/index.ts';

vi.mock(import('../db/index.ts'), () => ({
  insertDb: vi.fn(), 
  selectDb: vi.fn(), 
  updateDb: vi.fn(),
}));

describe('handleTransaction', () => {
    afterEach(() => {
      vi.resetAllMocks()
    })

    test('fails transaction if insufficient funds', () => {
        selectDb.mockReturnValue({account: 'sourceAccount', balance: 100});

        expect(() => handleTransaction({
          source: 'sourceAccount',
          destination: 'destinationAccount',
          amount: 200,
        })).toThrow('Insufficient funds for account sourceAccount')

        expect(selectDb).toHaveBeenCalledWith({
          table: 'balance',
          where: {account: 'sourceAccount'},
          single: true
        })
    })

   test('successfully processes transaction', () => {
        selectDb.mockImplementation(({where: {account}}) => {
          return [
            {account: 'sourceAccount', balance: 500},
            {account: 'destinationAccount', balance: 133.33}
          ].find(row => row.account === account)
        });

        const data = {
          source: 'sourceAccount',
          destination: 'destinationAccount',
          amount: 200,
        };

        expect(() => handleTransaction(data)).not.toThrow();

        expect(selectDb).toHaveBeenNthCalledWith(1, {
          table: 'balance',
          where: {account: 'sourceAccount'},
          single: true
        });

        expect(selectDb).toHaveBeenNthCalledWith(2, {
          table: 'balance',
          where: {account: 'destinationAccount'},
          single: true
        });

        expect(insertDb).toHaveBeenCalledWith({
          table: 'record',
          data,
        });

        expect(updateDb).toHaveBeenNthCalledWith(
          1,
          {
            table: 'balance', 
            where: { account: 'sourceAccount' }, 
            data: { balance: 500 - 200 }
          }
        );

        expect(updateDb).toHaveBeenNthCalledWith(
          2,
          {
            table: 'balance', 
            where: { account: 'destinationAccount' }, 
            data: { balance: 133.33 + 200 }
          }
        );
    })
})